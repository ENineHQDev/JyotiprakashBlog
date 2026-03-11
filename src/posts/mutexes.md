---
title: "Mutexes"
slug: "mutexes"
date: "2024-01-10T17:29:37.626Z"
brief: "Mutexes (short for mutual exclusions) are synchronization primitives used to prevent concurrent processes or threads from simultaneously executing critical sections of code that access shared resources. They are essential tools for solving the critic..."
readTime: 9
tags:
  - "mutex"
  - "synchronization"
  - "operating system"
tagSlugs:
  - "mutex"
  - "synchronization"
  - "operating-system"
seoTitle: "Mutexes"
seoDescription: "Mutexes (short for mutual exclusions) are synchronization primitives used to prevent concurrent processes or threads from simultaneously executing critical sections of code that access shared resources. They are essential tools for solving the critic..."
originalUrl: "https://blog.jyotiprakash.org/mutexes"
---

Mutexes (short for mutual exclusions) are synchronization primitives used to prevent concurrent processes or threads from simultaneously executing critical sections of code that access shared resources. They are essential tools for solving the critical section problem in multi-threaded applications.

### How Mutexes Help Solve the Critical Section Problem

Mutexes ensure that only one thread can own the mutex at a time. When a thread owns a mutex, it can safely enter its critical section, knowing no other thread will enter a critical section protected by the same mutex.

### Using Mutexes

Here's an example of how you might use mutexes:

```python
# Shared Resource
shared_resource = ...

# Mutex Declaration
mutex = Mutex()

# Thread A
def thread_A():
    mutex.lock()   # Lock the mutex before entering critical section
    # Critical Section
    # ... modify shared_resource or perform operations ...
    mutex.unlock() # Unlock the mutex after leaving critical section
    # Remainder Section
    # ...

# Thread B
def thread_B():
    mutex.lock()   # Lock the mutex before entering critical section
    # Critical Section
    # ... modify shared_resource or perform operations ...
    mutex.unlock() # Unlock the mutex after leaving critical section
    # Remainder Section
    # ...
```

### Explanation

* **Mutex Locking (**`mutex.lock()`): Before entering the critical section, a thread attempts to lock the mutex. If the mutex is already locked by another thread, the attempting thread will be blocked (put to sleep) until the mutex becomes available.
    
* **Critical Section:** The code that accesses or modifies shared resources. This part of the code is protected by the mutex, ensuring only one thread can execute this code at a time.
    
* **Mutex Unlocking (**`mutex.unlock()`): After finishing the operations in the critical section, the thread releases the mutex. This action unlocks the mutex and wakes up one of the blocked threads (if any), allowing it to acquire the mutex and enter its critical section.
    
* **Remainder Section:** Code that doesn't need synchronization and can be executed concurrently without requiring access to the mutex.
    

### Important Considerations

* **Deadlocks:** Care must be taken to avoid deadlocks, which can occur if two or more threads hold a mutex and are waiting for others to release a mutex.
    
* **Try-Lock Mechanism:** Some mutex implementations offer a try-lock feature, where a thread can attempt to lock a mutex and proceed without waiting if the mutex is not available.
    
* **Reentrancy:** Some mutexes are reentrant, meaning the same thread can lock the same mutex multiple times without causing a deadlock. Non-reentrant mutexes require careful programming to avoid self-deadlocks.
    

Atomic instructions in hardware are essential for developing efficient mutexes and other synchronization primitives. These instructions are executed entirely without interruption, ensuring that no other thread or process can access the variable being manipulated until the instruction is complete. This atomicity is crucial for maintaining consistency and preventing race conditions in concurrent environments.

### Atomic Instructions for Mutex Development

Two common atomic instructions used in mutex and synchronization primitives are:

1. **Test-and-Set:**
    
    * **Functionality:** This instruction atomically tests and sets a value. It reads a memory location and returns its old value, and then sets it to a new value in a single atomic step.
        
    * **Use in Mutexes:** It's often used to implement spinlocks, where a thread continuously checks (spins) a lock variable until it becomes available.
        
2. **Compare-and-Swap (CAS):**
    
    * **Functionality:** This instruction atomically compares the contents of a memory location to a given value and, only if they are the same, modifies the contents of that location to a new given value.
        
    * **Use in Mutexes:** CAS is more sophisticated than Test-and-Set and is used in many lock-free and wait-free algorithms. It allows a thread to proceed only if the observed state of a variable is as expected, which is crucial for many synchronization tasks.
        

### Using Test-and-Set for Mutex

Here's an example pseudo-code using the Test-and-Set instruction for implementing a simple mutex with two processes P0 and P1:

```python
# Shared Variables
lock = 0   # Mutex lock variable, 0 indicates unlocked, 1 indicates locked

# Atomic Test-and-Set Function
def test_and_set(lock_ptr):
    original = *lock_ptr
    *lock_ptr = 1
    return original

# Process P0
def process_P0():
    while test_and_set(&lock):  # Test-and-Set to acquire the lock
        # Busy wait if lock is already acquired
    # Critical Section
    # ...
    lock = 0  # Release the lock
    # Remainder Section
    # ...

# Process P1
def process_P1():
    while test_and_set(&lock):  # Test-and-Set to acquire the lock
        # Busy wait if lock is already acquired
    # Critical Section
    # ...
    lock = 0  # Release the lock
    # Remainder Section
    # ...
```

### Using Compare-and-Swap for Mutex

For Compare-and-Swap (CAS):

```python
# Shared Variables
lock = 0   # Mutex lock variable, 0 indicates unlocked, 1 indicates locked

# Atomic Compare-and-Swap Function
def compare_and_swap(lock_ptr, expected, new_value):
    if *lock_ptr == expected:
        *lock_ptr = new_value
        return True
    return False

# Process P0
def process_P0():
    while not compare_and_swap(&lock, 0, 1):  # Try to set lock from 0 to 1
        # Wait until the lock is successfully acquired
    # Critical Section
    # ...
    lock = 0  # Release the lock
    # Remainder Section
    # ...

# Process P1
def process_P1():
    while not compare_and_swap(&lock, 0, 1):  # Try to set lock from 0 to 1
        # Wait until the lock is successfully acquired
    # Critical Section
    # ...
    lock = 0  # Release the lock
    # Remainder Section
    # ...
```

### Explanation

* In both examples, `lock` is a shared variable used as a mutex. When a process wants to enter the critical section, it tries to acquire the lock.
    
* With **Test-and-Set**, the lock is acquired by continuously trying to set the lock variable to 1. If it’s already 1 (locked), the process waits (busy wait).
    
* With **Compare-and-Swap**, the process attempts to set the lock from 0 to 1. If the lock is already at 1, the process waits. CAS is more efficient as it reduces unnecessary writes to the lock variable.
    
* Once the lock is acquired, the process enters the critical section.
    
* After completing the critical section, the lock is set back to 0 (unlocked), allowing other processes to acquire the lock.
    

### Advantages of Atomic Instructions

* **Efficiency:** They are implemented at the hardware level, making them much faster than software-based solutions.
    
* **Simplicity:** Atomic operations simplify the implementation of synchronization primitives.
    
* **Avoiding Race Conditions:** They guarantee that complex operations on shared variables are completed without interruption, preventing race conditions.
    

These atomic instructions form the backbone of many modern concurrency control mechanisms in multi-threaded and multi-process environments.

Implementing mutex lock and unlock functions using atomic operations such as Test-and-Set (TAS) and Compare-and-Swap (CAS) requires careful design to ensure proper and efficient synchronization. Below are pseudocode implementations for both approaches:

### Using Test-and-Set (TAS)

In this approach, the `lock` function repeatedly calls the `test_and_set` function until it successfully acquires the lock. The `unlock` function simply sets the lock variable to 0 (unlocked).

```python
# Shared Variable
lock = 0  # 0 means unlocked, 1 means locked

# Atomic Test-and-Set Function
def test_and_set(lock_ptr):
    original = *lock_ptr
    *lock_ptr = 1
    return original

# Lock Function
def lock_mutex():
    while test_and_set(&lock):  # Keep trying to acquire the lock
        # Busy wait (spin)

# Unlock Function
def unlock_mutex():
    lock = 0  # Release the lock
```

### Explanation of TAS Implementation

* **Lock Function (**`lock_mutex`): Continuously calls `test_and_set` until it can set the `lock` from 0 to 1. If the lock is already held (i.e., `lock` is 1), it busy-waits (spins) until the lock becomes available.
    
* **Unlock Function (**`unlock_mutex`): Simply sets the `lock` variable to 0, indicating the lock is released.
    

### Using Compare-and-Swap (CAS)

In the CAS approach, the `lock` function uses a loop to repeatedly attempt to set the lock from 0 to 1 using the `compare_and_swap` function. The `unlock` function is similar to the one in the TAS implementation.

```python
# Shared Variable
lock = 0  # 0 means unlocked, 1 means locked

# Atomic Compare-and-Swap Function
def compare_and_swap(lock_ptr, expected, new_value):
    if *lock_ptr == expected:
        *lock_ptr = new_value
        return True
    return False

# Lock Function
def lock_mutex():
    while not compare_and_swap(&lock, 0, 1):  # Try to set lock from 0 to 1
        # Busy wait (spin) if lock is not acquired

# Unlock Function
def unlock_mutex():
    lock = 0  # Release the lock
```

### Explanation of CAS Implementation

* **Lock Function (**`lock_mutex`): Attempts to change `lock` from 0 to 1. If `lock` is already 1, the function keeps trying (spinning) until it's successful.
    
* **Unlock Function (**`unlock_mutex`): Sets `lock` to 0, indicating that the mutex is no longer in use.
    

Implementing mutex lock and unlock functions that put the calling thread to sleep instead of busy-waiting involves interaction with the operating system's scheduling mechanisms. Such mutexes are usually known as "blocking mutexes." They yield the processor when the lock is not available, allowing other threads or processes to run.

Here's a conceptual pseudo-code implementation for a blocking mutex using a wait queue. This implementation is more of a high-level overview, as the exact implementation details would depend on specific operating system APIs and capabilities.

```python
# Shared Variable
lock = 0  # 0 means unlocked, 1 means locked

# Wait Queue
wait_queue = []

# Atomic Compare-and-Swap Function
def compare_and_swap(lock_ptr, expected, new_value):
    if *lock_ptr == expected:
        *lock_ptr = new_value
        return True
    return False

# Lock Function
def lock_mutex():
    if not compare_and_swap(&lock, 0, 1):  # Try to set lock from 0 to 1
        # If lock is not acquired, add the thread to the wait queue and sleep
        wait_queue.append(current_thread())
        sleep_thread(current_thread())

# Unlock Function
def unlock_mutex():
    lock = 0  # Release the lock
    if wait_queue:
        # Wake up the next thread in the wait queue
        next_thread = wait_queue.pop(0)
        wake_up_thread(next_thread)
```

### Explanation

* **Lock Function (**`lock_mutex`):
    
    * The thread attempts to acquire the lock using an atomic `compare_and_swap`.
        
    * If the lock is not acquired (meaning another thread holds it), the thread is added to a wait queue and then put to sleep. The sleeping thread will not consume CPU cycles.
        
    * The operating system's scheduler will switch to running other threads or processes.
        
* **Unlock Function (**`unlock_mutex`):
    
    * The lock is released by setting it to 0.
        
    * If there are threads in the wait queue, the next thread in the queue is woken up.
        
    * Waking up a thread involves signaling it so that the OS scheduler can resume its execution.
        

### Key Considerations

* **OS Interaction:** This pseudo-code abstracts away the details of interacting with the OS's thread scheduler, which would be necessary to put threads to sleep and wake them up. Functions like `sleep_thread` and `wake_up_thread` are placeholders for these interactions.
    
* **Complexity:** Implementing a mutex that interacts with the OS scheduler is more complex than a simple spinlock. It typically requires OS-specific system calls.
    
* **Performance:** While blocking mutexes avoid busy-waiting and are more efficient in terms of CPU usage, they incur overhead due to context switching and the handling of the wait queue.
    
* **Deadlocks:** Care must be taken to avoid deadlocks, which can occur if the order of acquiring and releasing mutexes is not well-managed.
    

In real-world applications, such mutex implementations are provided by the operating system or programming language runtime libraries, and developers use these implementations rather than creating their own. This is because the interaction with the operating system's scheduler and handling of the wait queue are non-trivial and require deep integration with the system's threading and synchronization mechanisms.