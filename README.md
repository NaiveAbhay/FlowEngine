# FlowEngine ⚡
**A High-Performance, Distributed Automation Platform (Zapier Clone) with Web3 & OAuth Integration.**

FlowEngine is a production-ready automation engine designed to bridge the gap between traditional web events and the decentralized economy. It allows users to automate complex workflows, such as executing **Solana blockchain payouts** based on **GitHub contributions**, with full audit trails in **Google Sheets**.

---

## 🛠️ System Architecture (7-Service Ecosystem)
The project is fully containerized using **Docker** and follows a microservices pattern to ensure high availability and modularity.

1.  **Frontend (Next.js/React):** A visual dashboard for workflow design and real-time execution monitoring.
2.  **Primary Backend:** The control plane managing user authentication, Zap configurations, and metadata (Prisma/PostgreSQL).
3.  **Hooks Service:** A lightweight ingestion layer dedicated to capturing incoming webhooks with minimal latency.
4.  **Processor:** Implements the **Transactional Outbox Pattern**, polling the database and ensuring atomicity when pushing events to the queue.
5.  **Kafka (Event Bus):** The high-throughput "glue" that decouples triggers from execution, preventing data loss.
6.  **Worker (Consumer):** The core execution engine. It handles Regex parsing, Solana signing, and OAuth-authenticated API calls.
7.  **PostgreSQL:** The source of truth for user state, encrypted credentials, and transaction logs.



---

## 🚀 Key Technical Features

### 1. Kafka-Driven Horizontal Scaling
Unlike traditional automation tools, **FlowEngine** is built for massive scale.
* **Consumer Groups:** By leveraging Kafka partitions, the **Worker** service can be scaled horizontally (`docker-compose up --scale worker=5`).
* **Backpressure Management:** Kafka acts as a buffer, ensuring that spikes in GitHub webhooks don't crash the Solana or Google API integrations.
* **Fault Tolerance:** If a worker instance fails mid-execution, Kafka reassigns the task to another active worker in the group.

### 2. Web3 Payout Engine (Solana)
* **Dynamic Signing:** The worker retrieves encrypted private keys from action metadata and signs transactions using `@solana/web3.js`.
* **Devnet Integration:** Currently optimized for the Solana Devnet cluster for cost-free testing and verification.

### 3. OAuth 2.0 & Google Workspace
* **Delegated Access:** Uses professional OAuth 2.0 flows to let users link their Google accounts.
* **Automated Logging:** The worker uses refresh tokens to append execution data to user-owned Google Sheets automatically.

---

## 🏗️ The Data Flow
1.  **Trigger:** A GitHub PR is merged.
2.  **Ingestion:** **Hooks Service** records the event in the DB.
3.  **Queueing:** The **Processor** detects the new entry and pushes it to a **Kafka Topic**.
4.  **Execution:** A **Worker instance** picks up the message:
    * Regex extracts `Wallet Address`, `Amount`, and `Email`.
    * Signs and broadcasts the **Solana** transaction.
    * Appends a new row to **Google Sheets** via **OAuth**.
    * Dispatches a confirmation **Email**.

---

## 🚦 Getting Started

### Prerequisites
* Docker & Docker Compose
* A Solana Wallet (Backpack/Phantom) configured for Devnet
* Google Cloud Console credentials (for Sheets OAuth)

### Installation
1.  **Clone the Repo:**
    ```bash
    git clone [https://github.com/yourusername/FlowEngine.git](https://github.com/yourusername/FlowEngine.git)
    cd FlowEngine
    ```
2.  **Setup Environment:**
    Create `.env` files in `backend`, `worker`, and `hooks` directories based on the `.env.example` files provided.

3.  **Launch the Stack:**
    ```bash
    docker-compose up --build
    ```

4.  **Scale for High Traffic:**
    ```bash
    docker-compose up --scale worker=3 -d
    ```

---

## 🎓 Placement-Ready Talking Points
* **Distributed Systems:** "I used Kafka to decouple my services, allowing my workers to scale horizontally independently of my API layer."
* **Reliability:** "I implemented the Transactional Outbox Pattern to ensure that we never lose a payment event even if the database or broker restarts."
* **Security:** "I used OAuth 2.0 for third-party access and managed private key decoding through Action Metadata for multi-tenant support."

---
**FlowEngine** | Built by [Your Name] | IIIT Bhopal 2026
