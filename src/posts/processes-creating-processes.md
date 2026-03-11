---
title: "Processes creating processes"
slug: "processes-creating-processes"
date: "2024-01-31T10:37:25.766Z"
brief: "In Linux, processes create child processes by using system calls such as fork() or clone(). The fork() system call is particularly important and widely used for this purpose. When a process calls fork(), the operating system creates a new process tha..."
readTime: 11
tags:
tagSlugs:
seoTitle: "Processes creating processes"
seoDescription: "In Linux, processes create child processes by using system calls such as fork() or clone(). The fork() system call is particularly important and widely used for this purpose. When a process calls fork(), the operating system creates a new process tha..."
originalUrl: "https://blog.jyotiprakash.org/processes-creating-processes"
---

In Linux, processes create child processes by using system calls such as `fork()` or `clone()`. The `fork()` system call is particularly important and widely used for this purpose. When a process calls `fork()`, the operating system creates a new process that is a duplicate of the calling process. This new process is referred to as the child process, while the original process is the parent. Both processes will execute the code following the `fork()` call, but they can distinguish between themselves using the return value of `fork()`.

Here's a breakdown of how `fork()` works and a real-world example to illustrate its use:

### How `fork()` Works

* **Duplicate Process Creation**: `fork()` creates a new process by duplicating the existing process. The new process has its own unique process ID (PID), but its code, memory, and context are copied from the parent. Modifications in the memory of the child do not affect the parent, and vice versa.
    
* **Return Value**: `fork()` returns twice, once in the parent process and once in the child process. In the parent process, `fork()` returns the PID of the newly created child process. In the child process, it returns 0. If `fork()` fails, it returns -1 in the parent, and no child process is created.
    

### Real-world Example: Creating a Simple Child Process

Imagine you have a scenario where you need to perform a time-consuming data processing task, but you also need to continue executing other tasks in your main program without waiting for the processing to complete. You can use `fork()` to create a child process that handles the heavy processing, allowing the parent process to proceed with its execution.

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork(); // Create a new process

    if (pid == -1) {
        // Fork failed
        perror("fork failed");
        return -1;
    } else if (pid > 0) {
        // Parent process
        printf("Parent process, PID = %d\n", getpid());
        wait(NULL); // Wait for the child to finish
        printf("Child has finished execution.\n");
    } else {
        // Child process
        printf("Child process, PID = %d\n", getpid());
        // Perform time-consuming task here
        // For the sake of example, just sleep for 2 seconds
        sleep(2);
        printf("Child process is done doing its task.\n");
    }

    return 0;
}
```

In this example:

* The parent process calls `fork()` to create a child process.
    
* Both processes then check the return value of `fork()`.
    
* The child process enters the `else` branch, where it simulates a long task by sleeping for 2 seconds before printing a message indicating it's done.
    
* The parent process enters the `else if` branch, prints its PID, waits for the child process to complete using `wait(NULL)`, and then prints another message.
    
* This way, the parent process effectively delegates a time-consuming task to the child process, allowing for concurrent execution.
    

The `fork()` system call in Linux is a critical mechanism for process creation, which allows a running process (the parent) to spawn a new process (the child). To understand how `fork()` leads to the creation of two separate processes from a single original process, it's essential to dive into the state of a process before and after `fork()` is called, and how it differentiates between parent and child processes.

### Before `fork()`

Prior to calling `fork()`, there is only one process in memory. This process has its unique process structure, which includes:

* **Code (Text Segment)**: This is the executable code of the program.
    
* **Data Segment**: Contains global and static variables.
    
* **Stack**: Used for function calls, local variables, and control flow.
    
* **Heap**: Memory that is dynamically allocated during runtime.
    

This process executes its instructions sequentially, and when it reaches the `fork()` system call, it requests the creation of a new process.

### The Moment of `fork()`

When `fork()` is called, the operating system performs several steps:

1. **Duplicate Process**: The OS duplicates the entire process, including its code, data segment, stack, and heap. The new process is almost an exact copy of the parent process but is assigned a new unique process ID (PID).
    
2. **Return Value Handling**: `fork()` is designed to return twice: once in the parent process and once in the child process. However, the return values are different:
    
    * In the **parent process**, `fork()` returns the PID of the newly created child process. This allows the parent to keep track of its child processes.
        
    * In the **child process**, `fork()` returns 0. This is how the child knows it's the offspring of the fork operation.
        

### After `fork()`

After `fork()` completes, there are now two separate processes in memory:

* **Parent Process**: Continues execution from the point after the `fork()` call, with `fork()` having returned the PID of the child. It can use this information to manage the child process (e.g., wait for it to terminate).
    
* **Child Process**: Also resumes execution from the point after `fork()`, but in its context, `fork()` returned 0. This distinction is crucial because it allows the child process to know that it is not the original process and can behave accordingly (e.g., execute different code paths or terminate).
    

### Differentiation and Independence

The differentiation between the parent and child processes, established by the return value of `fork()`, is fundamental. Without this mechanism, both processes would not be able to identify their roles (parent or child), leading to confusion and potentially conflicting actions.

### Executing a New Program from a Child Process

Suppose you have a simple scenario where the parent process needs to execute an external program, such as the `ls` command (which lists directory contents), but also continue with its own execution flow after the child process has completed. The parent will use `wait()` to pause its execution until the child finishes executing the new program, and it will capture the child's exit status to determine how the child process ended.

Here's how you can implement this:

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork(); // Create a new process

    if (pid == -1) {
        // Fork failed
        perror("fork failed");
        return 1;
    } else if (pid > 0) {
        // Parent process
        int status;
        printf("Parent process, PID = %d\n", getpid());
        waitpid(pid, &status, 0); // Wait for the child to finish and capture its status
        if (WIFEXITED(status)) {
            printf("Child exited with status %d\n", WEXITSTATUS(status));
        } else {
            printf("Child terminated abnormally\n");
        }
    } else {
        // Child process
        printf("Child process, PID = %d. Executing 'ls'...\n", getpid());
        // Replace the child's memory with the 'ls' command
        execl("/bin/ls", "ls", "-l", (char *)NULL);
        // If execl returns, it means it failed
        perror("execl failed");
        exit(1); // Exit child with error status if execl fails
    }

    return 0;
}
```

### How It Works:

* **Before** `execl()`: The child process is an exact copy of the parent, including the code to be executed next.
    
* **Calling** `execl()`: The child process invokes `execl()` to load and execute the `ls` command. The first argument is the path to the executable (`/bin/ls`), followed by the arguments to `ls`, with the last argument being `NULL` to signify the end of the arguments.
    
* **Memory Replacement**: `execl()` replaces the entire memory space of the child process with the new program (`ls`). This includes the code, data, stack, and heap segments. The child process's PID remains the same, but its execution context completely changes to that of the `ls` program.
    
* **No Return**: If `execl()` is successful, it does not return to the calling process, as the original program's code, including the call to `execl()`, has been replaced. Execution begins from the `main()` function of the `ls` program.
    
* **Parent Waits**: The parent process waits for the child process to complete its execution of `ls` using `waitpid()`. It captures the exit status of the child, which can indicate normal completion or an error.
    
* **Error Handling**: If `execl()` fails (for example, if the specified program doesn't exist), it returns to the child process. The child then prints an error message and exits with a non-zero status, which the parent can detect.
    

This example demonstrates how a child process can execute a different program while allowing the parent process to manage and respond to the child's execution outcome, illustrating the powerful process control mechanisms available in Unix-like operating systems.

In a typical Linux system, processes are organized in a hierarchical structure known as the process tree. At the root of this tree is the init process, which is traditionally the first process started by the kernel at boot time and has a process ID (PID) of 1 (not 0, as might be mistakenly thought; PID 0 is reserved for the scheduler process in the kernel and is not a general-purpose process like those initiated by users and system services). The init process is responsible for starting system services and user-space applications. Each process in the system, except for the init process, is created by another process. The creating process is called the parent process, and the newly created process is called the child process.

Here's a simple ASCII art representation of a process tree in a Linux system:

```plaintext
         init(1)
         /    \
        /      \
    bash(100)  httpd(101)
      |           |
      |           +--- httpd(102)
      |           |
      |           +--- httpd(103)
      |
      +--- vim(200)
      |
      +--- gcc(201)
```

In this tree:

* `init(1)` is the root process from which all other processes are descended. It has PID 1.
    
* `bash(100)` and `httpd(101)` are child processes of `init`. This means that `bash` and `httpd` were started by `init`. The numbers in parentheses are the PIDs (Process IDs).
    
* `httpd(102)` and `httpd(103)` are child processes of `httpd(101)`, indicating that the main `httpd` process has spawned additional processes to handle its tasks.
    
* `vim(200)` and `gcc(201)` are child processes of `bash(100)`, showing that a user operating within a bash shell has started `vim` and `gcc`.
    

This hierarchical structure allows for efficient process management, including signaling and process termination. When a parent process terminates, it can signal its child processes to terminate as well, ensuring that processes do not remain running indefinitely after their initiating context has ended. This structure also aids in organizing processes in a manner that reflects their real-world interrelationships and dependencies.

In Linux and Unix-like operating systems, processes can end up in two special states: "zombie" and "orphan." Understanding these states is crucial for system administration and process management.

### Zombie Process

A zombie process is a process that has completed execution but still has an entry in the process table. This state occurs when a process has finished executing but its parent process has not yet called `wait()` to read its exit status. The zombie process holds information about its termination status for the parent to collect. Once the parent reads this status, the zombie is removed from the process table by the operating system.

**Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main() {
    pid_t pid = fork();

    if (pid > 0) {
        // Parent process
        printf("Parent process, PID = %d\n", getpid());
        sleep(20); // Sleep to simulate delay in calling wait()
        // Parent does not call wait, child remains a zombie until parent finishes
    } else if (pid == 0) {
        // Child process
        printf("Child process, PID = %d terminating\n", getpid());
        // Child exits immediately
        exit(0);
    }

    return 0;
}
```

In this example, the child process exits immediately after printing its message, while the parent process sleeps for 20 seconds. If you check the process table (e.g., using `ps -ef | grep <PID>` or similar commands) during this sleep period, you'll find the child process in a zombie state, as the parent has not yet called `wait()` to collect its exit status.

### Orphan Process

An orphan process is a child process whose parent has terminated or exited. In such cases, the orphaned process is adopted by the `init` process (or another system process like `systemd` on modern systems), which then becomes its new parent. The `init` process periodically calls `wait()` to collect the exit status of any child processes, ensuring that no zombies remain.

**Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main() {
    pid_t pid = fork();

    if (pid > 0) {
        // Parent process
        printf("Parent process, PID = %d terminating\n", getpid());
        // Parent exits immediately
        exit(0);
    } else if (pid == 0) {
        // Child process
        sleep(20); // Keep child alive for a while
        printf("Orphan child, PID = %d, Parent PID = %d\n", getpid(), getppid());
    }

    return 0;
}
```

In this example, the parent process exits immediately, while the child process sleeps for 20 seconds. During this sleep, the parent exits, making the child an orphan. If you check the child's parent PID (`getppid()`) after the parent has exited, it will show the PID of the `init` system process (or equivalent), indicating that the child has been adopted.

### What Happens to These Processes?

* **Zombie Processes**: Remain in the process table until their exit status is collected by their parent. If the parent never calls `wait()`, zombies can accumulate, wasting system resources.
    
* **Orphan Processes**: Are adopted by `init` or a similar system process, which ensures they are not left in a zombie state. Once the orphan finishes execution, `init` will collect its exit status, allowing the system to clean up properly.
    

Managing these processes correctly is vital for maintaining system health and preventing resource leaks.

Fork puzzles are a great way to deepen understanding of process creation and behavior in Unix-like operating systems. Here are a few puzzles that involve the `fork()` system call, designed to challenge you to think about how processes are created and how control flows through a program after a `fork()`.

### Puzzle 1: Basic Fork

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    fork();
    printf("Hello\n");
    return 0;
}
```

**Question:** How many times will "Hello" be printed?

### Puzzle 2: Fork in a Loop

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    for(int i = 0; i < 2; i++) {
        fork();
        printf("Hello\n");
    }
    return 0;
}
```

**Question:** How many times will "Hello" be printed?

### Puzzle 3: Nested Forks

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    fork();
    fork();
    printf("Hello\n");
    return 0;
}
```

**Question:** How many times will "Hello" be printed?

### Puzzle 4: Fork and Conditional Execution

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    if(fork() == 0) {
        /* Child process */
        printf("Hello from Child\n");
    } else {
        /* Parent process */
        printf("Hello from Parent\n");
    }
    return 0;
}
```

**Question:** How many times will "Hello from Child" and "Hello from Parent" be printed, respectively?

### Puzzle 5: Fork in a Function

```c
#include <stdio.h>
#include <unistd.h>

void doFork() {
    fork();
    printf("Hello\n");
}

int main() {
    doFork();
    doFork();
    return 0;
}
```

**Question:** How many times will "Hello" be printed?