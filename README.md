# Enterprise Online Banking Application

## Overview
This is an enterprise-grade online banking application built with modern cloud-native technologies.

### Tech Stack
- **Frontend**: React (Vite) with Microfrontend Architecture (Module Federation).
- **Backend**: Java 21, Spring Boot 3, Spring GraphQL.
- **Database**: MongoDB.
- **Infrastructure**: Docker, Kubernetes, Nginx.
- **CI/CD**: GitHub Actions.

## Architecture
```mermaid
graph TD
    User[User Browser] -->|HTTP/GraphQL| Nginx[Nginx / Ingress]
    Nginx -->|Serve Static| Frontend[Frontend Microfrontend]
    Nginx -->|Proxy /graphql| Backend[Backend Service]
    Backend -->|Read/Write| Mongo[MongoDB]
    
    subgraph Kubernetes Cluster
        Nginx
        Frontend
        Backend
        Mongo
    end
```

## Functionality
1. **User Authentication**: Register and Login using JWT-based stateless authentication.
2. **Dashboard**: View account balances and details fetched via GraphQL.
3. **Fund Transfer**: Transfer money between accounts with reliable transaction recording in MongoDB.
4. **Transaction History**: View past transactions (stored as documents).

## How to Run

### Local (Docker Compose) - Recommended
Prerequisites: Docker & Docker Compose.
```bash
docker-compose up --build
```
Access the application at `http://localhost:5173`.

### Local (Manual)
**Backend:**
```bash
cd backend
./gradlew bootRun
```
(Requires MongoDB running on localhost:27017)

**Frontend:**
```bash
cd frontend
npm run dev
```

### Kubernetes Deployment
```bash
kubectl apply -f k8s/
```
Start `minikube tunnel` (if using Minikube) to access the LoadBalancer/NodePort.

## CI/CD
The project includes a GitHub Actions pipeline (`.github/workflows/ci-cd.yaml`) that automatically builds and "deploys" (simulated) the application on push to main.
