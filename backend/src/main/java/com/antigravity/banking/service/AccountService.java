package com.antigravity.banking.service;

import com.antigravity.banking.model.Account;
import com.antigravity.banking.model.User;
import com.antigravity.banking.repository.AccountRepository;
import com.antigravity.banking.repository.TransactionRepository;
import com.antigravity.banking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;

    public List<Account> getUserAccounts(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return accountRepository.findByUserId(user.getId());
    }

    // Mongo Transactions require replica set. For DEV single node, @Transactional might fail without config.
    // For this task, we assume standard Mongo atomicity per document, or replica set is active.
    // We will keep @Transactional but be aware it needs replica set.
    @Transactional
    public Account createAccount(String username, String accountType) {
         User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
         
         String accountNumber = UUID.randomUUID().toString().substring(0, 10).toUpperCase();

         Account account = Account.builder()
                 .userId(user.getId())
                 .accountNumber(accountNumber)
                 .accountType(accountType)
                 .balance(BigDecimal.ZERO)
                 .createdAt(LocalDateTime.now())
                 .build();
         
         return accountRepository.save(account);
    }

    @Transactional
    public void transferFunds(String sourceAccountNumber, String targetAccountNumber, BigDecimal amount, String username) {
        Account source = accountRepository.findByAccountNumber(sourceAccountNumber)
                .orElseThrow(() -> new RuntimeException("Source account not found"));
        Account target = accountRepository.findByAccountNumber(targetAccountNumber)
                .orElseThrow(() -> new RuntimeException("Target account not found"));

        User user = userRepository.findById(source.getUserId()).orElseThrow();
        if (!user.getUsername().equals(username)) {
            throw new RuntimeException("Account does not belong to authenticated user");
        }

        if (source.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient funds");
        }

        source.setBalance(source.getBalance().subtract(amount));
        target.setBalance(target.getBalance().add(amount));

        accountRepository.save(source);
        accountRepository.save(target);

        com.antigravity.banking.model.Transaction transaction = com.antigravity.banking.model.Transaction.builder()
                .sourceAccountNumber(sourceAccountNumber)
                .targetAccountNumber(targetAccountNumber)
                .amount(amount)
                .description("Transfer from " + sourceAccountNumber + " to " + targetAccountNumber)
                .timestamp(LocalDateTime.now())
                .build();
        
        transactionRepository.save(transaction);
    }
}
