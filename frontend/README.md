# Online Banking Frontend

## Overview
This is the frontend application for the Online Banking system. It is a **Single Page Application (SPA)** built with **React 18** and **TypeScript**, using **Vite** for the build system. It is designed as a **Microfrontend** using Module Federation.

## Technologies
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Variables & Semantic Classes)
- **State/Data**: React Hooks + `fetch` (for GraphQL)
- **Routing**: React Router DOM

## Control Flow
The following diagram illustrates how the Frontend interacts with the Backend:

```mermaid
graph LR
    User((User))
    subgraph Frontend [React App]
        Page[TransferPage]
        Hook[graphqlRequest]
    end
    
    subgraph Infrastructure
        Nginx[Nginx Proxy]
    end
    
    subgraph Backend [Backend Service]
        API[GraphQL Endpoint]
    end

    User -->|Clicks Transfer| Page
    Page -->|Calls| Hook
    Hook -->|POST /graphql| Nginx
    Nginx -->|Proxy pass| API
    API -->|JSON Response| Nginx
    Nginx -->|JSON Response| Hook
    Hook -->|Update UI| Page
    Page -->|Show Success| User
```

## running Locally
```bash
npm install
npm run dev
```
Access at `http://localhost:5173`.
*Requests will fail if Backend is not running or if proxy is not configured (use Docker Compose for best results).*
