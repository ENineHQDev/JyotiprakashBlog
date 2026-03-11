---
title: "Bounded Buffer Problem"
slug: "bounded-buffer-problem"
date: "2024-01-10T18:07:23.338Z"
brief: "The Bounded Buffer problem, also known as the Producer-Consumer problem, is a classic example of a multi-process synchronization problem. The problem describes two processes, the producer and the consumer, who share a common, fixed-size buffer used a..."
readTime: 5
tags:
  - "producer consumer"
  - "semaphore"
  - "synchronization"
  - "operating system"
tagSlugs:
  - "producer-consumer"
  - "semaphore"
  - "synchronization"
  - "operating-system"
seoTitle: "Bounded Buffer Problem"
seoDescription: "The Bounded Buffer problem, also known as the Producer-Consumer problem, is a classic example of a multi-process synchronization problem. The problem describes two processes, the producer and the consumer, who share a common, fixed-size buffer used a..."
originalUrl: "https://blog.jyotiprakash.org/bounded-buffer-problem"
---

The Bounded Buffer problem, also known as the Producer-Consumer problem, is a classic example of a multi-process synchronization problem. The problem describes two processes, the producer and the consumer, who share a common, fixed-size buffer used as a queue.

### Problem Description:

1. **Producer**: It generates an item and puts it into the buffer. If the buffer is full, the producer must wait for the consumer to consume an item.
    
2. **Consumer**: It takes (consumes) items out of the buffer. If the buffer is empty, the consumer must wait for the producer to fill the buffer with at least one item.
    
3. **Buffer**: A finite-sized array or storage space where items are held.
    

### Without Synchronization:

When there is no synchronization mechanism (like semaphores or locks) to control the access to the buffer, it leads to race conditions. Race conditions occur when multiple processes access and manipulate shared data concurrently and the outcome of the execution depends on the particular order in which the access takes place.

This code will illustrate how a race condition might occur:

#### Producer:

```bash
procedure producer()
    while true
        item = produceItem()

        while counter == BUFFER_SIZE
            ; wait for empty space

        buffer[in] = item
        in = (in + 1) % BUFFER_SIZE
        counter = counter + 1
end procedure
```

#### Consumer:

```bash
procedure consumer()
    while true

        while counter == 0
            ; wait for items

        item = buffer[out]
        out = (out + 1) % BUFFER_SIZE
        counter = counter - 1
        consumeItem(item)
end procedure
```

### Race Condition:

* **Shared Variables**: The `buffer`, `counter`, `in`, and `out` are shared between the producer and consumer.
    
* **Race Condition Scenario**:
    
    * Imagine the `counter` is 1, which means there is one item in the buffer.
        
    * Both producer and consumer read the `counter` simultaneously.
        
    * The producer sees the `counter` is less than `BUFFER_SIZE` and decides to add an item. At the same time, the consumer sees the `counter` is more than 0 and decides to remove an item.
        
    * Both try to update the `counter` and the buffer (`in` and `out` pointers) concurrently.
        
    * This could lead to two types of issues:
        
        * **Overlapping Writes**: The producer and consumer might overwrite each other's changes to the buffer or the `counter`.
            
        * **Invalid State**: The `counter` might end up with a value that does not accurately reflect the number of items in the buffer (e.g., it might become negative or exceed `BUFFER_SIZE`).
            

Without synchronization, the integrity of the shared data is compromised, leading to unpredictable and incorrect outcomes in the program. In real-world applications, this would necessitate the use of synchronization mechanisms like mutexes, semaphores, or condition variables to avoid such race conditions.

To solve the Bounded Buffer (or Producer-Consumer) problem safely, we use synchronization mechanisms like semaphores and a mutex. In this context:

1. **Semaphores**: We use two counting semaphores, `full` and `empty`.
    
    * `full` counts the number of items in the buffer (initially 0).
        
    * `empty` counts the number of empty slots in the buffer (initially equal to the buffer size).
        
2. **Mutex**: This is a binary semaphore used to ensure mutual exclusion when accessing and modifying shared resources (like the buffer, `in`, and `out` variables). It protects the critical section where the shared memory is accessed.
    

### Explanation:

#### Producer:

1. **Produce an Item**: The producer creates an item to be added to the buffer.
    
2. **Wait on** `empty` Semaphore: Before adding the item to the buffer, the producer decreases the `empty` semaphore (using a `wait` operation). If `empty` is greater than zero, it proceeds; if `empty` is zero, it means the buffer is full, and the producer must wait.
    
3. **Lock Mutex**: Once an empty slot is confirmed, the producer locks the mutex to enter the critical section. This ensures no other process (like the consumer) can enter its critical section and modify the shared buffer.
    
4. **Add Item to Buffer**: The producer places the item in the buffer and updates the `in` pointer.
    
5. **Unlock Mutex**: After adding the item, the producer releases the mutex, allowing other processes to enter their critical sections.
    
6. **Signal** `full` Semaphore: The producer increments the `full` semaphore (using a `signal` operation) to indicate that a new item has been added to the buffer.
    

#### Consumer:

1. **Wait on** `full` Semaphore: The consumer waits on the `full` semaphore. If `full` is greater than zero, it proceeds; if `full` is zero, it means the buffer is empty, and the consumer must wait.
    
2. **Lock Mutex**: Once an item is confirmed, the consumer locks the mutex to enter the critical section, ensuring exclusive access to the buffer.
    
3. **Remove Item from Buffer**: The consumer takes an item from the buffer and updates the `out` pointer.
    
4. **Unlock Mutex**: The consumer then releases the mutex, allowing other processes (like the producer) to enter their critical sections.
    
5. **Signal** `empty` Semaphore: Finally, the consumer increments the `empty` semaphore to indicate that an item has been consumed and an empty slot is available in the buffer.
    

### With Synchronization:

#### Producer:

```bash
procedure producer()
    while true
        item = produceItem()

        wait(empty)  ; wait if buffer is full
        wait(mutex)  ; enter critical section

        buffer[in] = item
        in = (in + 1) % BUFFER_SIZE

        signal(mutex) ; leave critical section
        signal(full)  ; increment count of full slots
end procedure
```

#### Consumer:

```bash
procedure consumer()
    while true
        wait(full)   ; wait if buffer is empty
        wait(mutex)  ; enter critical section

        item = buffer[out]
        out = (out + 1) % BUFFER_SIZE

        signal(mutex) ; leave critical section
        signal(empty) ; increment count of empty slots

        consumeItem(item)
end procedure
```

### Safety and Deadlock Avoidance:

* **Safety**: The mutual exclusion provided by the mutex ensures that the buffer is accessed by only one process at a time, preventing race conditions and ensuring the integrity of the shared data.
    
* **Deadlock Avoidance**: The use of semaphores `full` and `empty` ensures that the producer and consumer wait appropriately when the buffer is full or empty, respectively. This orderly waiting prevents deadlock scenarios.
    

By carefully coordinating the producer and consumer using semaphores and a mutex, we ensure safe and efficient access to the shared buffer, solving the bounded buffer problem reliably.