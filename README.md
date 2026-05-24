# Digital Banking System Backend

A secure and scalable backend banking system developed as part of the Backend Engineering Assignment. The system supports customer onboarding, account creation, account funding, transfers, transaction history, and integration with NIBSSByPhoenix APIs.

---

## Features

### Customer Onboarding

- BVN/NIN verification integration
- Secure customer registration
- Verification required before account creation

### Account Management

- Automatic account creation after onboarding
- One account per customer
- ₦15,000 pre-funded balance for testing

### Core Banking Operations

- Name enquiry
- Intra-bank transfer
- Inter-bank transfer
- Account balance check
- Transaction status check

### Transaction Management

- Transaction history tracking
- Secure customer data isolation
- Customers can only access their own transactions

### NIBSS API Integration

- Integrated with NIBSSByPhoenix APIs
- Secure API authentication using provided credentials

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- TypeScript / JavaScript
- JWT Authentication
- REST API

---

## Project Structure

```bash
src/
│
├── controllers/
├── routes/
├── models/
├── services/
├── middlewares/
├── utils/
├── config/
└── app.js
```
