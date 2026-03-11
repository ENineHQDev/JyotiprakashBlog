---
title: "Input/Ouput in C"
slug: "inputouput-in-c"
date: "2024-03-31T04:47:41.215Z"
brief: "Here we're diving into the world of Input/Output (I/O) in C—a fundamental concept that underpins many of the operations you'll perform in your programming journey. C programming offers a rich set of I/O operations, essential for interacting with the ..."
readTime: 15
tags:
tagSlugs:
seoTitle: "Input/Ouput in C"
seoDescription: "Here we're diving into the world of Input/Output (I/O) in C—a fundamental concept that underpins many of the operations you'll perform in your programming journey. C programming offers a rich set of I/O operations, essential for interacting with the ..."
originalUrl: "https://blog.jyotiprakash.org/inputouput-in-c"
---

Here we're diving into the world of Input/Output (I/O) in C—a fundamental concept that underpins many of the operations you'll perform in your programming journey. C programming offers a rich set of I/O operations, essential for interacting with the external environment, such as reading input from the user, writing output to the console, and managing files. These operations are not just limited to displaying messages or collecting user input; they extend to handling complex data storage and retrieval mechanisms, including working with text and binary files.

In this post, we will start by exploring the standard I/O channels provided by C: `stdin` for standard input, `stdout` for standard output, and `stderr` for standard error. These channels form the backbone of console I/O operations, allowing your programs to communicate with users and the system. We'll discuss how to use these streams to read input and display output, along with the significance of buffering and how it affects your I/O operations.

Moving beyond the console, we'll delve into file I/O in C, covering both text and binary modes. You'll learn how to open, read, write, and close files, and we'll discuss the differences between text and binary files and when to use each. This section will arm you with the knowledge to manage data persistence, enabling your programs to store information across sessions.

The concept of each Linux process having three basic channels — stdin, stdout, and stderr — is fundamental to the Unix philosophy of inter-process communication and data streams. These channels are a part of the process's file descriptor table, allowing for communication between processes and the manipulation of input and output data. Here's a breakdown of each:

**1\. Standard Input (stdin)**

* **File Descriptor:** 0
    
* **Purpose:** stdin, or standard input, is the default source of input for a process. It is typically associated with the keyboard input from the user but can be redirected to read input from a file or another process. For example, when a command is executed in the shell without any redirection, it reads data entered by the user from the terminal. However, with redirection or piping, the command can read input from a file or the output of another command.
    

2\. **Standard Output (stdout)**

* **File Descriptor:** 1
    
* **Purpose:** stdout, or standard output, is the default output channel for a process. It's used to output the results or data produced by a command or a program. By default, this output is displayed on the terminal, but it can be redirected to a file, another command, or a device. This allows for the output of one command to be used as input to another, enabling the chaining of commands and the construction of pipelines.
    

3\. **Standard Error (stderr)**

* **File Descriptor:** 2
    
* **Purpose:** stderr, or standard error, is used specifically for outputting error messages and diagnostics from a process. Unlike stdout, stderr is unbuffered, ensuring that error messages are output immediately without waiting for the buffer to fill. This is crucial for debugging and logging, as it allows error messages to be displayed on the terminal or redirected to a separate file from the standard output. This separation helps in troubleshooting and ensures that error messages do not interfere with the output data.
    

File descriptors are integral to understanding how Unix-like operating systems, including Linux, manage and reference open files and other I/O streams. Essentially, a file descriptor is a non-negative integer that uniquely identifies an open file or a data stream within a process. It serves as an index in a per-process table maintained by the operating system, which records the files and streams the process is interacting with. This concept is pivotal for various I/O operations, including reading from and writing to files, network communication, and inter-process communication.

In Unix and Unix-like systems, the file descriptors 0, 1, and 2 are specially reserved:

* **0** is always assigned to `stdin` (standard input). It represents the default input source for a program, usually the keyboard.
    
* **1** is always assigned to `stdout` (standard output). It represents the default output destination, typically the terminal or console.
    
* **2** is always assigned to `stderr` (standard error). This is used for outputting error messages and diagnostics, separate from the main output stream.
    

These descriptors are automatically opened by the operating system for every new process and are traditionally connected to the terminal that started the process. They facilitate basic I/O operations without requiring the program to open any additional files or streams for standard communication with the user or other processes.

While 0, 1, and 2 are reserved for `stdin`, `stdout`, and `stderr`, respectively, they can be closed and reassigned if necessary. Closing one of these standard file descriptors might be done for various reasons, such as redirecting standard output or standard error to a file or another output source, or to prevent a child process inherited during a fork from using these channels.

Once a standard file descriptor is closed, its number can be reassigned to a new file or stream the next time a file is opened. The operating system assigns the lowest available file descriptor number for new files. Therefore, if `stdin`, `stdout`, or `stderr` are closed, their file descriptors (0, 1, 2) can be reused for new files or streams opened by the process.

When a new file is opened, the operating system assigns it the lowest available file descriptor number. If none of the standard file descriptors have been closed, the new file will receive a file descriptor greater than 2. This is because file descriptors are allocated sequentially and the first three are reserved as explained.

The process of file descriptor allocation ensures that each open file or stream has a unique identifier within the process, allowing the process to manage multiple files and streams simultaneously. It also allows for more sophisticated I/O management techniques, such as file descriptor duplication and redirection, which are fundamental for creating pipelines and redirecting I/O in shell scripting and system programming.

The C programming language provides standard library functions like `printf` and `scanf` for performing output and input operations. These functions, by default, work with `stdout` and `stdin`, respectively, which correspond to the file descriptors 1 and 0 in Unix-like operating systems. This default behavior is intuitive for most applications, where input is typically taken from the keyboard, and output is sent to the terminal.

However, by manipulating file descriptors, specifically by closing standard file descriptors and opening files, you can redirect the input and output operations of these functions to files. Here's a basic demonstration of how this mechanism works with `printf` and `scanf`, showing how closing a standard file descriptor and opening a file can change the default behavior:

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <fcntl.h>

int main() {
    // Close stdout
    close(1); 

    // Open a new file. If stdout (fd=1) was closed, the new file will get fd=1
    int fd = open("output.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (fd == -1) {
        perror("Failed to open file");
        return EXIT_FAILURE;
    }

    // Now, printf writes to the file instead of the console
    printf("This will be written to the file 'output.txt'\n");

    // Close the file
    close(fd);

    return 0;
}
```

In this example, we first close `stdout` using `close(1);`. We then open a new file `output.txt` with the `open` system call. Because we closed file descriptor 1, the open call will return 1 (assuming no errors), effectively replacing `stdout` with a file. Any subsequent calls to `printf` will write to `output.txt` instead of the terminal.

Redirecting `stdin` follows a similar pattern but involves reading from a file instead of writing to it:

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <fcntl.h>

int main() {
    // Close stdin
    close(0);

    // Open a new file for reading. If stdin (fd=0) was closed, the new file will get fd=0
    int fd = open("input.txt", O_RDONLY);
    if (fd == -1) {
        perror("Failed to open file");
        return EXIT_FAILURE;
    }

    // Now, scanf reads from the file instead of the keyboard
    char buffer[100];
    if (scanf("%99s", buffer) == 1) { // Reads a string from the file
        printf("Read from file: %s\n", buffer);
    } else {
        printf("Failed to read from file\n");
    }

    // Close the file
    close(fd);

    return 0;
}
```

In this case, we close `stdin` and open `input.txt` for reading. Since file descriptor 0 was closed, `open` will return 0, effectively making `input.txt` the new `stdin`. Any call to `scanf` will then read from `input.txt` instead of waiting for keyboard input.

To introduce students to working with text files in C, we can start with a comprehensive example that demonstrates creating a file (if it doesn't exist), writing a substantial amount of text to it, and then reading the text back. The example will be divided into three main parts:

1. **Creating and Writing to a Text File**
    
2. **Reading from the Text File**
    

To create a file and write text to it, we'll use the `fopen`, `fprintf`, and `fclose` functions. If the file specified by `fopen` doesn't exist, it will be created. We'll open the file in "write" mode (`"w"`), which also clears the file if it already exists and starts with a fresh slate.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *fp;
    char *filename = "example.txt";

    // Open file for writing
    fp = fopen(filename, "w");
    if (fp == NULL) {
        perror("Unable to open file for writing");
        return EXIT_FAILURE;
    }

    // Write text to the file
    for (int i = 0; i < 100; i++) {
        fprintf(fp, "This is line %d\n", i);
    }

    // Close the file
    fclose(fp);

    return 0;
}
```

**Key Points:**

* `FILE *fp;` declares a file pointer, which is used for file operations.
    
* `fopen(filename, "w");` opens the file for writing. If the file doesn't exist, it's created.
    
* `fprintf(fp, "This is line %d\n", i);` writes formatted text to the file. It works similarly to `printf` but directs the output to a file.
    
* `fclose(fp);` closes the file, which is necessary to flush any buffered output to the disk and free system resources.
    

To read the text back from the file, we'll use `fopen` in "read" mode (`"r"`), `fgets` for reading lines of text, and `fclose` to close the file.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *fp;
    char *filename = "example.txt";
    char buffer[1024];

    // Open file for reading
    fp = fopen(filename, "r");
    if (fp == NULL) {
        perror("Unable to open file for reading");
        return EXIT_FAILURE;
    }

    // Read and print each line of the file
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        printf("%s", buffer); // Each line includes a newline character
    }

    // Close the file
    fclose(fp);

    return 0;
}
```

**Key Points:**

* `fopen(filename, "r");` opens the file for reading. The file must exist, or `fopen` will return `NULL`.
    
* `fgets(buffer, sizeof(buffer), fp);` reads a line from the file into `buffer`, including the newline character. It stops reading if it encounters EOF (End Of File) or if the buffer is full.
    
* The loop continues until `fgets` returns `NULL`, which indicates that the end of the file has been reached or an error occurred.
    
* It's important to check for errors after file operations. In production code, you would also check for errors after `fprintf` and `fgets` calls.
    

In the context of C and systems programming, understanding the distinction between `fopen` and `open` is vital, as these functions, while serving the purpose of opening files for I/O operations, differ significantly in their abstraction level, usage, and the libraries they belong to. `fopen`, part of the Standard C Library and included via `stdio.h`, operates at a higher level of abstraction, returning a `FILE` pointer for use with high-level I/O functions like `fprintf` and `fscanf`, and automatically handles buffering to enhance performance. It offers various modes for reading, writing, and appending, both in text and binary formats, making it well-suited for portable C applications. Conversely, `open`, rooted in the POSIX API and accessed through `unistd.h` (or `fcntl.h` for file control operations on Unix/Linux), provides a low-level interface, returning a file descriptor (an integer) that is used with system calls such as `read` and `write`. It allows for fine-grained control over file access through a combination of flags (e.g., `O_RDONLY`, `O_CREAT`) but lacks automatic buffering, placing the burden of efficiency and error handling directly on the programmer. While `open` is powerful and offers detailed control over file operations, its direct manipulation of file descriptors and the need to manage aspects like manual buffering and platform-specific behaviors make it less portable and more complex to use compared to `fopen`, which abstracts away many underlying details for ease of use and portability across different operating systems.

Working with binary files in C involves handling data at the byte level, making it crucial for applications that deal with non-text data, such as images, executable files, and data serialization formats. Here's an example demonstrating how to read a binary file and copy its contents to another file. The example assumes the source file exists and the destination file does not; it performs minimal error checking for brevity but includes comments on where and how to extend it for robust error handling.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *srcFile;
    FILE *destFile;
    const char *srcFilename = "source.bin";
    const char *destFilename = "destination.bin";

    // Open the source file in binary read mode
    srcFile = fopen(srcFilename, "rb");
    if (srcFile == NULL) {
        perror("Error opening source file");
        return EXIT_FAILURE;
    }

    // Open the destination file in binary write mode
    destFile = fopen(destFilename, "wb");
    if (destFile == NULL) {
        perror("Error opening destination file");
        fclose(srcFile); // Make sure to close srcFile before exiting
        return EXIT_FAILURE;
    }

    // Copy data from srcFile to destFile
    char buffer[1024]; // Buffer to hold data read from the source file
    size_t bytesRead;
    while ((bytesRead = fread(buffer, 1, sizeof(buffer), srcFile)) > 0) {
        fwrite(buffer, 1, bytesRead, destFile);
    }

    // Close both files
    fclose(srcFile);
    fclose(destFile);

    return 0;
}
```

**Explanation**

* **Binary Mode**: Opening files in binary mode (`"rb"` for reading, `"wb"` for writing) is crucial for binary files to ensure data is read and written exactly as is, without any translation (e.g., newline conversion).
    
* **Buffering**: The code uses a buffer (`buffer[1024]`) to temporarily store bytes read from the source file before writing them to the destination file. This buffered approach is efficient for copying large files.
    
* **Reading and Writing**: The `fread` function reads up to `sizeof(buffer)` bytes from `srcFile` into `buffer`, and `fwrite` writes the bytes read (`bytesRead`) to `destFile`. This loop continues until `fread` returns 0, indicating the end of the file or an error.
    
* **Error Handling**: Minimal error handling is shown using `perror` for file open failures. Robust applications should also check the return values of `fread` and `fwrite` for errors.
    

**This is interesting and if you can understand this, you have learnt almost every concept we've covered until now -&gt;**

This task involves several steps, from dynamically allocating memory for a variable number of students and their subjects, to writing and reading this structured data to and from a file. Let's break down the process into digestible parts with code snippets and explanations.

First, we define our `Subject` and `Student` structs as shown previously. For simplicity, these definitions are assumed to be included at the beginning of our code.

We need to collect data about a variable number of students and their subjects from the user. This involves dynamic memory allocation.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char subjectName[50]; // Using fixed-size arrays for simplicity
    int marks;
} Subject;

typedef struct {
    int ID;
    char name[50]; // Using fixed-size arrays for simplicity
    Subject* subjects;
    int numSubjects;
} Student;

int main() {
    int numStudents;
    printf("Enter number of students: ");
    scanf("%d", &numStudents);
    getchar(); // Consume the newline character

    // Dynamically allocate an array for the students
    Student* students = (Student*)malloc(numStudents * sizeof(Student));

    for (int i = 0; i < numStudents; ++i) {
        students[i].ID = i + 1;
        printf("Enter name for student %d: ", i + 1);
        fgets(students[i].name, 50, stdin);

        printf("Enter number of subjects for student %d: ", i + 1);
        scanf("%d", &students[i].numSubjects);
        getchar(); // Consume the newline character

        // Dynamically allocate an array for the subjects
        students[i].subjects = (Subject*)malloc(students[i].numSubjects * sizeof(Subject));

        for (int j = 0; j < students[i].numSubjects; ++j) {
            printf("Enter subject %d name: ", j + 1);
            fgets(students[i].subjects[j].subjectName, 50, stdin);

            printf("Enter marks for %s: ", students[i].subjects[j].subjectName);
            scanf("%d", &students[i].subjects[j].marks);
            getchar(); // Consume the newline character
        }
    }
}
```

**Explanation**

* We prompt the user to enter the number of students and allocate memory for that many `Student` structs.
    
* For each student, we collect their name and the number of subjects, then allocate memory for their subjects.
    
* Subject names and marks are collected in nested loops.
    

After collecting the data, we write it to a file. Here, we opt for a simple binary format for efficiency and simplicity.

```c
// Opening a file for writing binary data
FILE* file = fopen("students.dat", "wb");
if (file == NULL) {
    perror("Error opening file");
    // Free memory and exit if file opening fails
    for (int i = 0; i < numStudents; ++i) {
        free(students[i].subjects);
    }
    free(students);
    return EXIT_FAILURE;
}

// Writing the number of students first
fwrite(&numStudents, sizeof(int), 1, file);

// Writing each student's data
for (int i = 0; i < numStudents; ++i) {
    fwrite(&students[i].ID, sizeof(int), 1, file);
    fwrite(students[i].name, sizeof(students[i].name), 1, file);
    fwrite(&students[i].numSubjects, sizeof(int), 1, file);

    // Writing subjects for each student
    for (int j = 0; j < students[i].numSubjects; ++j) {
        fwrite(students[i].subjects[j].subjectName, sizeof(students[i].subjects[j].subjectName), 1, file);
        fwrite(&students[i].subjects[j].marks, sizeof(int), 1, file);
    }
}

fclose(file);
```

**Explanation**

* The file is opened in binary write mode. We then write the total number of students, followed by each student's data and their subjects' data.
    
* We use `fwrite` to write data directly to the file in binary format.
    

Reading the data back involves opening the file in binary read mode, reading the data into a dynamically allocated array, and then processing or displaying it as needed. This part is symmetrical to the writing process, using `fread` in place of `fwrite`.

```c
// Re-open the file for reading binary data
FILE* file = fopen("students.dat", "rb");
if (file == NULL) {
    perror("Error opening file for reading");
    return EXIT_FAILURE;
}

int readNumStudents = 0;
// Reading the number of students
fread(&readNumStudents, sizeof(int), 1, file);

// Dynamically allocate an array to hold the students read from the file
Student* readStudents = (Student*)malloc(readNumStudents * sizeof(Student));

for (int i = 0; i < readNumStudents; ++i) {
    // Read each student's ID, name, and number of subjects
    fread(&readStudents[i].ID, sizeof(int), 1, file);
    fread(readStudents[i].name, sizeof(readStudents[i].name), 1, file);
    fread(&readStudents[i].numSubjects, sizeof(int), 1, file);

    // Allocate memory for the subjects of the student
    readStudents[i].subjects = (Subject*)malloc(readStudents[i].numSubjects * sizeof(Subject));

    for (int j = 0; j < readStudents[i].numSubjects; ++j) {
        // Read each subject's name and marks
        fread(readStudents[i].subjects[j].subjectName, sizeof(readStudents[i].subjects[j].subjectName), 1, file);
        fread(&readStudents[i].subjects[j].marks, sizeof(int), 1, file);
    }
}

fclose(file);

// Example of how to use the data read from the file (e.g., print it)
for (int i = 0; i < readNumStudents; ++i) {
    printf("Student ID: %d\n", readStudents[i].ID);
    printf("Student Name: %s", readStudents[i].name); // name includes newline
    for (int j = 0; j < readStudents[i].numSubjects; ++j) {
        printf("Subject: %s", readStudents[i].subjects[j].subjectName); // subjectName includes newline
        printf("Marks: %d\n", readStudents[i].subjects[j].marks);
    }
    printf("\n");
}

// Don't forget to free the allocated memory after use!
for (int i = 0; i < readNumStudents; ++i) {
    free(readStudents[i].subjects);
}
free(readStudents);
```