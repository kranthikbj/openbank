package com.antigravity.banking.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "accounts")
public class Account {

    @Id
    private String id;

    private String accountNumber;
    private BigDecimal balance;
    
    // In Mongo, we might reference by ID or embed. Referencing by ID (ownerId) is cleaner for relationship updates.
    private String userId; 

    private String accountType; // SAVINGS, CHECKING
    private LocalDateTime createdAt;
}
