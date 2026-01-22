# 🏦 Mini Banking System: Concurrency & Distributed Design

![Bank Icon](https://img.icons8.com/fluency/48/000000/bank.png)

**Author:** Idriss Bado

---

## 🎯 What You're Aiming For
This checkpoint helps you consolidate your understanding of concurrency control and distributed database design through a guided scenario. You will analyze transaction behavior, propose locking strategies, and outline how a basic banking system's data could be fragmented and replicated across branches.

---

## Part 1 - Transaction Management (Conceptual)

### Scenario
Two users simultaneously initiate transfers that involve the same account.

### 1️⃣ Concurrency Issue
- **Lost Update**: Both transactions read the same balance and update it, causing one update to overwrite the other.
- **Dirty Read**: One transaction reads uncommitted changes from another, leading to inconsistent balances.

### 2️⃣ Locking Mechanism
- **Shared Lock (S)**: For reading balances.
- **Exclusive Lock (X)**: For updating balances (transfers).
- **Rule**: Only one transaction can hold an exclusive lock at a time; shared locks can coexist unless an exclusive lock is requested.

### 3️⃣ Locking Strategy
- **Pessimistic Locking** is preferred here because:
  - Banking transactions are critical and must avoid conflicts.
  - It prevents lost updates and dirty reads by locking the account row during the transaction.

### 4️⃣ Transaction Schedule Table
| Step | T1 (User A)         | T2 (User B)         | Safe? |
|------|---------------------|---------------------|-------|
| 1    | Lock A (X)          |                     | Yes   |
| 2    | Read A, Subtract $  |                     | Yes   |
| 3    |                     | Lock A (waits)      | Yes   |
| 4    | Write A, Unlock A   |                     | Yes   |
| 5    |                     | Lock A (X)          | Yes   |
| 6    |                     | Read A, Subtract $  | Yes   |
| 7    |                     | Write A, Unlock A   | Yes   |

- **Result:** Schedule is safe; no lost updates or dirty reads.

---

## Part 2 - Distributed Database Planning (High-Level)

### 1️⃣ Horizontal Fragmentation
- **Customers Table**: Fragment by branch location.
  - Tunis: Customers WHERE branch = 'Tunis'
  - Sousse: Customers WHERE branch = 'Sousse'
  - Sfax: Customers WHERE branch = 'Sfax'

### 2️⃣ Vertical Fragmentation
- **Separate customer email** (or login info) into a different table for security and normalization.

### 3️⃣ Replication Strategy
- **Replicate:**
  - Customer info (for identification at any branch)
  - Account balances (for up-to-date access)
- **Do NOT replicate:**
  - Transaction history (can be large; better to allocate)

### 4️⃣ Allocation for Transaction History
- **Dynamic allocation** is preferred:
  - Transaction history grows rapidly and is accessed based on recent activity.
  - Dynamic allocation allows efficient storage and retrieval, adapting to usage patterns.

---

> Professional, innovative, and ready for real-world banking systems!
