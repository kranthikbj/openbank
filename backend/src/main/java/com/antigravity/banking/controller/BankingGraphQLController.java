package com.antigravity.banking.controller;

import com.antigravity.banking.model.Account;
import com.antigravity.banking.model.User;
import com.antigravity.banking.service.AccountService;
import com.antigravity.banking.service.UserDetailsServiceImpl;
import com.antigravity.banking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;

import java.math.BigDecimal;
import java.util.List;

@Controller
@RequiredArgsConstructor
public class BankingGraphQLController {

    private final AccountService accountService;
    private final UserRepository userRepository;
    private final com.antigravity.banking.repository.TransactionRepository transactionRepository;

    @QueryMapping
    public User me() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findByUsername(auth.getName()).orElse(null);
    }

    @QueryMapping
    public List<Account> myAccounts() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return accountService.getUserAccounts(auth.getName());
    }

    @MutationMapping
    public Account createAccount(@Argument String type) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return accountService.createAccount(auth.getName(), type);
    }

    @MutationMapping
    public String transferFunds(@Argument String sourceAccountNumber, @Argument String targetAccountNumber, @Argument Float amount) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        accountService.transferFunds(sourceAccountNumber, targetAccountNumber, BigDecimal.valueOf(amount), auth.getName());
        return "Transfer successful";
    }

    @QueryMapping
    public List<com.antigravity.banking.model.Transaction> transactions(@Argument String accountNumber) {
        // In a real app, verify user owns the account
        return transactionRepository.findBySourceAccountNumberOrTargetAccountNumberOrderByTimestampDesc(accountNumber, accountNumber);
    }
}
