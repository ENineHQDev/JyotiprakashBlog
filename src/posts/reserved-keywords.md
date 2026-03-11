---
title: "Reserved Keywords"
slug: "reserved-keywords"
date: "2023-12-31T02:00:51.905Z"
brief: "The latest specification for the C programming language is the ISO/IEC 9899:2018 standard, commonly referred to as C18. Below is a list of keywords defined in this standard. These keywords are reserved by the language for specific uses and cannot be ..."
readTime: 2
tags:
  - "reserved"
  - "Keywords"
  - "c programming"
tagSlugs:
  - "reserved"
  - "keywords"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Reserved Keywords"
seoDescription: "The latest specification for the C programming language is the ISO/IEC 9899:2018 standard, commonly referred to as C18. Below is a list of keywords defined in this standard. These keywords are reserved by the language for specific uses and cannot be ..."
originalUrl: "https://blog.jyotiprakash.org/reserved-keywords"
---

The latest specification for the C programming language is the ISO/IEC 9899:2018 standard, commonly referred to as C18. Below is a list of keywords defined in this standard. These keywords are reserved by the language for specific uses and cannot be used for other purposes, like naming variables or functions.

The table is organized into four columns for easier reference:

| Keyword | Keyword | Keyword | Keyword |
| --- | --- | --- | --- |
| auto | break | case | char |
| const | continue | default | do |
| double | else | enum | extern |
| float | for | goto | if |
| inline | int | long | register |
| restrict | return | short | signed |
| sizeof | static | struct | switch |
| typedef | union | unsigned | void |
| volatile | while | \_Alignas | \_Alignof |
| \_Atomic | \_Bool | \_Complex | \_Generic |
| \_Imaginary | \_Noreturn | *Static*assert | *Thread*local |

### What Does "Reserved" Mean?

In the context of a programming language, "reserved" means that these keywords have a specific meaning and function within the language's syntax and cannot be used for anything other than their intended purpose. For instance, you cannot name a variable "if" or "while" because these words are reserved for control flow statements in C.

Here's a simple example demonstrating the use of some of these keywords:

```c
#include <stdio.h>

int main() {
    int count;
    for (count = 0; count < 5; count++) {
        printf("Count is: %d\n", count);
    }
    return 0;
}
```

In this snippet:

* `int` is a keyword used to declare an integer variable.
    
* `for` is a keyword used to create a loop.
    
* `return` is a keyword used to return a value from a function.
    

Using these reserved keywords for other purposes, like naming variables, would result in a syntax error. For instance, `int for;` would not be valid because `for` is a reserved keyword.