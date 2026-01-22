// Part 1: Transaction Management (Conceptual)
// Author: Idriss Bado

/*
Scenario: Two users simultaneously initiate transfers that involve the same account.

1. Concurrency Issue:
   - Lost Update: Both transactions read the same balance and update it, causing one update to overwrite the other.
   - Dirty Read: One transaction reads uncommitted changes from another, leading to inconsistent balances.

2. Locking Mechanism:
   - Shared Lock (S): For reading balances.
   - Exclusive Lock (X): For updating balances (transfers).
   - Only one transaction can hold an exclusive lock at a time; shared locks can coexist unless an exclusive lock is requested.

3. Locking Strategy:
   - Pessimistic Locking is preferred because banking transactions are critical and must avoid conflicts. It prevents lost updates and dirty reads by locking the account row during the transaction.

4. Transaction Schedule Table:
| Step | T1 (User A)         | T2 (User B)         | Safe? |
|------|---------------------|---------------------|-------|
| 1    | Lock A (X)          |                     | Yes   |
| 2    | Read A, Subtract $  |                     | Yes   |
| 3    |                     | Lock A (waits)      | Yes   |
| 4    | Write A, Unlock A   |                     | Yes   |
| 5    |                     | Lock A (X)          | Yes   |
| 6    |                     | Read A, Subtract $  | Yes   |
| 7    |                     | Write A, Unlock A   | Yes   |
*/

// Part 2: Distributed Database Planning (High-Level)

/*
1. Horizontal Fragmentation:
   - Customers Table: Fragment by branch location.
     - Tunis: Customers WHERE branch = 'Tunis'
     - Sousse: Customers WHERE branch = 'Sousse'
     - Sfax: Customers WHERE branch = 'Sfax'

2. Vertical Fragmentation:
   - Separate customer email (or login info) into a different table for security and normalization.

3. Replication Strategy:
   - Replicate:
     - Customer info (for identification at any branch)
     - Account balances (for up-to-date access)
   - Do NOT replicate:
     - Transaction history (can be large; better to allocate)

4. Allocation for Transaction History:
   - Dynamic allocation is preferred:
     - Transaction history grows rapidly and is accessed based on recent activity.
     - Dynamic allocation allows efficient storage and retrieval, adapting to usage patterns.
*/
