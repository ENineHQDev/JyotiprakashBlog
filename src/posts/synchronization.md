---
title: "Synchronization?"
slug: "synchronization"
date: "2024-01-10T09:11:40.028Z"
brief: "In the realm of computing and software development, synchronization is a fundamental concept that ensures the orderly execution of processes and the integrity of data. This concept becomes particularly crucial in systems where multiple operations occ..."
readTime: 6
tags:
  - "synchronization"
  - "operating system"
tagSlugs:
  - "synchronization"
  - "operating-system"
seoTitle: "Synchronization?"
seoDescription: "In the realm of computing and software development, synchronization is a fundamental concept that ensures the orderly execution of processes and the integrity of data. This concept becomes particularly crucial in systems where multiple operations occ..."
originalUrl: "https://blog.jyotiprakash.org/synchronization"
---

In the realm of computing and software development, synchronization is a fundamental concept that ensures the orderly execution of processes and the integrity of data. This concept becomes particularly crucial in systems where multiple operations occur concurrently, such as in operating systems, multi-threaded applications, and distributed systems. A lack of synchronization can lead to a multitude of problems, ranging from data corruption to system inconsistencies, and even catastrophic failures in critical applications. To illustrate the importance and impact of synchronization, let's explore a simple yet revealing example involving a bank account transaction, followed by other real-world scenarios where synchronization plays a pivotal role. This introduction serves as a gateway to understanding why synchronization is not just a technical necessity but also a cornerstone in building reliable and efficient systems.

### 1\. Bank Account Scenario:

Imagine a bank account with a balance of $1000. Two transactions occur almost simultaneously: a debit (withdrawal) of $500 and a credit (deposit) of $500. Ideally, the account balance should remain $1000 after these transactions. However, without proper synchronization, the following issues might arise:

* **Race Condition**: Both the debit and credit operations try to access and modify the account balance at the same time. Without synchronization, one operation might read the balance before the other operation has finished updating it. For instance, if both read the balance as $1000, one subtracts $500 and the other adds $500, the final balance could be either $500 or $1500 instead of $1000.
    
* **Data Corruption**: Without synchronization, the data (account balance) could be corrupted, leading to incorrect account balances being recorded. This is a serious issue in financial systems where accuracy is paramount.
    
* **Inconsistency**: The lack of synchronization can lead to inconsistent states in the system. The account statement might show a debit before a credit or vice versa, leading to confusion and potentially erroneous financial decisions.
    

### 2\. Other Real-World Examples:

* **Air Traffic Control Systems**: Without synchronization, two controllers might simultaneously authorize two planes to use the same runway, leading to catastrophic results.
    
* **E-Commerce Stock Management**: Imagine an online store with a single item left in stock. Without synchronization, two customers might be able to purchase that item at the same time, leading to overselling and subsequent operational and customer service issues.
    
* **Multiplayer Online Games**: In games, actions like movement, combat, or item usage need to be synchronized. Lack of synchronization can lead to players seeing different versions of the game world, leading to unfair advantages and a poor gaming experience.
    

To delve into the details of a race condition in a banking scenario, let's consider two processes: `Withdraw` and `Deposit`, both operating on a shared variable, the `BankBalance`. This variable is stored in a specific memory location. We will walk through the steps that can lead to a race condition, highlighting the role of memory locations, registers, and the lack of atomicity in operations.

### Initial Setup:

* **BankBalance**: Stored at memory location, say `0xABC123`. Initial value is $1000.
    
* **Withdraw Process**: Aims to withdraw $500.
    
* **Deposit Process**: Aims to deposit $500.
    

### Steps Leading to a Race Condition:

1. **Withdraw Process Starts**:
    
    * The current `BankBalance` ($1000) is loaded from memory location `0xABC123` into a CPU register, say `Register1`.
        
    * `Register1` performs the withdrawal operation: `Register1 = Register1 - $500`.
        
    * The new balance in `Register1` is now $500.
        
2. **Context Switch Before Saving**:
    
    * Before the Withdraw process can write this updated balance back to `0xABC123`, a context switch occurs. This switch pauses the Withdraw process and starts the Deposit process.
        
3. **Deposit Process Starts**:
    
    * It also loads the current `BankBalance` from the same memory location `0xABC123` into another CPU register, say `Register2`. Note that it still reads $1000 because the Withdraw process hasn't updated the memory yet.
        
    * `Register2` performs the deposit operation: `Register2 = Register2 + $500`.
        
    * The new balance in `Register2` is now $1500.
        
4. **Deposit Process Completes**:
    
    * The Deposit process writes back the new balance ($1500) to the memory location `0xABC123`.
        
    * The Deposit process finishes, and the control switches back to the Withdraw process.
        
5. **Withdraw Process Resumes**:
    
    * The Withdraw process now resumes and writes the value from `Register1` ($500) to the memory location `0xABC123`.
        
    * This overwrites the deposit operation done by the Deposit process.
        

### Result of Race Condition:

* The final value in the `BankBalance` at memory location `0xABC123` is now $500, not the expected $1000. The Deposit process's action has been completely negated by the later write of the Withdraw process.
    

### Why Does This Happen?

* The key issue here is the lack of atomicity in the operations. The sequence of "read-modify-write" is not atomic, meaning it's not completed in a single, indivisible operation.
    
* Due to the context switch, the Withdraw process's read-modify-write sequence is interrupted, allowing the Deposit process to perform its own read-modify-write cycle.
    
* When the Withdraw process resumes, it's unaware of the changes made by the Deposit process and thus overwrites the `BankBalance`.
    

The concept of race conditions, as illustrated in the banking example, is commonly associated with multiprocessor systems where multiple operations literally happen at the same time (parallel processing). However, it's crucial to understand that race conditions can also occur in single-processor systems, highlighting the difference between parallel and concurrent processing.

### Concurrent vs. Parallel Processing:

1. **Parallel Processing**:
    
    * Involves multiple processors handling different tasks simultaneously.
        
    * True simultaneous execution of different threads or processes.
        
    * Example: A multiprocessor system where one processor handles the Withdraw process and another handles the Deposit process at the exact same time.
        
2. **Concurrent Processing**:
    
    * Occurs in both single-processor and multiprocessor systems.
        
    * Processes/threads make progress over time, but not necessarily simultaneously.
        
    * In a single-processor system, the CPU rapidly switches between different tasks (context switching), giving the illusion that they are happening at the same time.
        
    * Example: A single processor alternating between the Withdraw and Deposit processes.
        

### Race Conditions in Single-Processor Systems:

* In a single-processor system, race conditions can occur due to the way the operating system handles task scheduling and context switching. The processor can switch execution from one process to another (concurrency), which can lead to race conditions if the processes share a common resource (like the bank balance in our example).
    
* The problem arises not from the simultaneous execution of processes (as in parallel processing) but from the lack of coordination and synchronization between these processes when accessing shared resources.
    
* Even though only one process executes at a time, the interleaving of operations (due to context switching) without proper synchronization can lead to inconsistent states or incorrect results.
    

### Key Takeaway:

* Concurrency is sufficient for race conditions to occur; parallel processing is not a requirement. This is an important distinction because it means that race conditions are a concern in any system where multiple processes or threads share resources, regardless of whether it's a single or multiprocessor system.
    
* Understanding this concept is crucial for software developers and system designers, as it underscores the importance of implementing synchronization mechanisms, even in seemingly simple, single-processor systems, to ensure data integrity and system reliability.