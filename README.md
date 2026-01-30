# Smart Queue Backend

## Introduction

Smart Queue Backend is a modern server-side application designed to manage digital queue systems efficiently. It provides APIs for queue creation, token management, real-time status updates, and user authentication. The system is ideal for organizations that require robust virtual queuing, such as clinics, banks, or government offices.

## Features

- RESTful APIs for queue and token management
- Real-time queue status updates
- Secure authentication and authorization
- Admin and user roles with distinct permissions
- Comprehensive logging and error handling
- Flexible configuration options for various environments

## Requirements

- Node.js (v14 or higher)
- npm or yarn
- MongoDB or other supported database
- Redis (for session and cache, if enabled)
- Environment variables for sensitive settings

## Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/pruthvideepam/smart-queue-backend.git
    cd smart-queue-backend
    ```

2. Install dependencies:

    ```bash
    npm install
    # or
    yarn install
    ```

3. Copy the sample environment file and configure settings:

    ```bash
    cp .env.example .env
    ```

4. Start the server:

    ```bash
    npm start
    # or
    yarn start
    ```

## Usage

After starting the server, the backend will expose a set of API endpoints for managing queues and tokens. Use a REST client (like Postman) or the frontend application to interact with the APIs.

### Typical Workflow

- Admin creates a queue for a service.
- Users request tokens via the API.
- The system manages the queue, issues tokens, and provides real-time updates.
- Admin can advance, pause, or reset the queue.
- Users receive status updates on their position.

### Example API Usage

#### 1. Queue Creation (Admin)

Send a POST request to create a new queue.

#### 2. Token Request (User)

Send a POST request to join a queue and receive a token.

#### 3. Queue Status

Send a GET request to fetch current queue status or track a token.

## Configuration

Configure the backend using the `.env` file. Key settings include:

- `PORT`: Port for the server to listen on.
- `DB_URI`: MongoDB connection string.
- `REDIS_URL`: Redis connection string (if used).
- `JWT_SECRET`: Secret for JWT token generation.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: Default admin credentials for initial setup.

Tweak these settings as per your deployment environment.

## API Endpoints

The backend exposes RESTful APIs for queue and token management. Below are sample endpoints:

### Queue Management

#### Create Queue (POST /api/queues)

#### Get Queue Status (GET /api/queues/:id)

### Token Management

#### Request Token (POST /api/tokens)

#### Track Token (GET /api/tokens/:tokenId)

### Authentication

#### Login (POST /api/auth/login)

#### Logout (POST /api/auth/logout)

## Architecture

The backend follows a modular structure with controllers, services, and models. It uses middleware for authentication, validation, and logging.

```mermaid
flowchart TD
    UserClient[User Client] --> APIRouter[API Router]
    APIRouter --> AuthController[Authentication Controller]
    APIRouter --> QueueController[Queue Controller]
    APIRouter --> TokenController[Token Controller]
    AuthController --> AuthService[Auth Service]
    QueueController --> QueueService[Queue Service]
    TokenController --> TokenService[Token Service]
    AuthService --> DB[Database]
    QueueService --> DB
    TokenService --> DB
```

## Database Schema

The system uses collections for Queues, Tokens, and Users. Below is a simplified entity relationship diagram:

```mermaid
erDiagram
    USER ||--o{ TOKEN : owns
    QUEUE ||--o{ TOKEN : contains
    USER {
        string id
        string email
        string password
        string role
    }
    QUEUE {
        string id
        string name
        string status
    }
    TOKEN {
        string id
        string queueId
        string userId
        string status
        date issuedAt
    }
```

## Support and Contributions

Feel free to open issues or submit pull requests for improvements and bug fixes. For major changes, please discuss via GitHub issues first.
