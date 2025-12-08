# Online Banking Backend

## Overview
This is the backend service for the Online Banking Application. It provides a **GraphQL API** for managing users, accounts, and transactions. It is built using **Java 21**, **Spring Boot 3**, and **Spring Data MongoDB**.

## Technologies
- **Language**: Java 21
- **Framework**: Spring Boot 3.2.5
- **API**: Spring GraphQL
- **Database**: MongoDB (Spring Data MongoDB)
- **Security**: Spring Security + JWT
- **Build Tool**: Gradle

## Control Flow
The following diagram illustrates how a request (e.g., Transfer Funds) flows through the system:

```mermaid
sequenceDiagram
    participant Client
    participant Controller as BankingGraphQLController
    participant Service as AccountService
    participant Repo as AccountRepository
    participant DB as MongoDB

    Client->>Controller: "Mutation: transferFunds"
    activate Controller
    Controller->>Service: "transferFunds(source, target, amount)"
    activate Service
    
    Service->>Repo: "findByAccountNumber(source)"
    activate Repo
    Repo-->>DB: "Query"
    DB-->>Repo: "Account Document"
    Repo-->>Service: "Source Account"
    deactivate Repo

    Service->>Repo: "findByAccountNumber(target)"
    activate Repo
    Repo-->>DB: "Query"
    DB-->>Repo: "Account Document"
    Repo-->>Service: "Target Account"
    deactivate Repo

    Note right of Service: "Validate Balance & Ownership"

    Service->>Service: "Update Balances"
    
    Service->>Repo: "save(source)"
    Service->>Repo: "save(target)"
    
    Service->>DB: "Insert Transaction Document"
    
    Service-->>Controller: "Success / Transaction ID"
    deactivate Service
    
    Controller-->>Client: "GraphQL Response"
    deactivate Controller
```

## Running Locally
```bash
./gradlew bootRun
```
*Requires MongoDB running on localhost:27017*

## Docker
Build and run via Docker Compose from the root directory.
