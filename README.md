# YaYa Wallet Dashboard

A simple dashboard to monitor transactions from YaYa Wallet using their sandbox REST API.

---

## Features

- List transactions in a table
- Pagination support
- Search by sender, receiver, cause, or transaction ID
- Visual indicator for incoming (green) and outgoing (red) transactions
- Responsive layout using Tailwind CSS
- Safe handling of API credentials via `.env.local`

---

## Getting Started

### Prerequisites

- Node.js v24+
- npm v11+
- Yarn (optional)
- A sandbox account from YaYa Wallet to get API credentials

---

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Haile444/Yaya-transaction.git
cd yaya-transactions
Install dependencies:

npm install
# or
yarn


Create a .env.local file in the project root:

# Your Yaya Wallet sandbox API key
YAYA_API_KEY=your-sandbox-api-key

# Your Yaya Wallet sandbox API secret
YAYA_API_SECRET=your-sandbox-api-secret

# Base URL for Yaya Wallet Sandbox API
YAYA_API_BASE=https://sandbox.yayawallet.com

# Allowed origin for requests (development only)
ALLOWED_ORIGIN=http://localhost:3000
Install dependencies:

npm install
# or
yarn


Create a .env.local file in the project root:

# Your Yaya Wallet sandbox API key
YAYA_API_KEY=your-sandbox-api-key

# Your Yaya Wallet sandbox API secret
YAYA_API_SECRET=your-sandbox-api-secret

# Base URL for Yaya Wallet Sandbox API
YAYA_API_BASE=https://sandbox.yayawallet.com

# Allowed origin for requests (development only)
ALLOWED_ORIGIN=http://localhost:3000