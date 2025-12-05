package com.antigravity.banking.repository;

import com.antigravity.banking.model.Transaction;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface TransactionRepository extends MongoRepository<Transaction, String> {
    List<Transaction> findBySourceAccountNumberOrTargetAccountNumberOrderByTimestampDesc(String source, String target);
}
