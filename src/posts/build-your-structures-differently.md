---
title: "Build your structures differently"
slug: "build-your-structures-differently"
date: "2023-12-24T21:31:34.656Z"
brief: "In C programming, structures are used to group different types of variables under a single name. Initializing a structure involves setting its member variables to specific values. Here are different ways to initialize structures in C, along with exam..."
readTime: 3
tags:
  - "struct"
  - "initialization"
  - "assignment"
  - "c programming"
tagSlugs:
  - "struct"
  - "initialization"
  - "assignment"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Build your structures differently"
seoDescription: "In C programming, structures are used to group different types of variables under a single name. Initializing a structure involves setting its member variables to specific values. Here are different ways to initialize structures in C, along with exam..."
originalUrl: "https://blog.jyotiprakash.org/build-your-structures-differently"
---

In C programming, structures are used to group different types of variables under a single name. Initializing a structure involves setting its member variables to specific values. Here are different ways to initialize structures in C, along with examples and explanations:

1. **Member-wise Initialization:** You can initialize each member of the structure individually.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1;
        p1.x = 10;
        p1.y = 20;
    
        printf("Point: (%d, %d)\n", p1.x, p1.y);
    
        return 0;
    }
    ```
    
2. **Designated Initializers (C99 and later):** You can use designated initializers to specify the values for specific members of the structure.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1 = {.x = 10, .y = 20};
    
        printf("Point: (%d, %d)\n", p1.x, p1.y);
    
        return 0;
    }
    ```
    
3. **Initialization during Declaration:** You can initialize a structure when declaring it.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    } p1 = {10, 20};
    
    int main() {
        printf("Point: (%d, %d)\n", p1.x, p1.y);
    
        return 0;
    }
    ```
    

Choose the method that best fits your coding style and requirements. The designated initializer syntax is a concise and readable way introduced in C99, but not all compilers support it. If you're working with an older compiler or in a constrained environment, member-wise initialization or initialization during declaration might be more appropriate.

In C, you can assign values to structures in various ways, depending on your preference and the specific scenario. Below are different methods with detailed code examples and explanations:

1. **Direct Assignment:** You can assign values to structure members directly. We have seen this before in this post.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1;
        p1.x = 10;
        p1.y = 20;
    
        printf("Point: (%d, %d)\n", p1.x, p1.y);
    
        return 0;
    }
    ```
    
    Explanation: Here, a structure variable `p1` is declared, and its members `x` and `y` are assigned values directly.
    
2. **Using a Temporary Structure:** You can create a temporary structure and then assign it to another structure.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1 = {10, 20};
        struct Point p2;
    
        // Assign values using a temporary structure
        p2 = p1;
    
        printf("Point: (%d, %d)\n", p2.x, p2.y);
    
        return 0;
    }
    ```
    
    Explanation: The values of `p1` are assigned to `p2` by creating a temporary structure.
    
3. **Using Pointers:** You can use pointers to assign values to structure members.
    
    ```c
    #include <stdio.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1 = {10, 20};
        struct Point p2;
        struct Point *ptr1 = &p1;
        struct Point *ptr2 = &p2;
    
        // Assign values using pointers
        ptr2->x = ptr1->x;
        ptr2->y = ptr1->y;
    
        printf("Point: (%d, %d)\n", p2.x, p2.y);
    
        return 0;
    }
    ```
    
    Explanation: Pointers `ptr1` and `ptr2` are used to assign values from one structure to another.
    
4. **Using memcpy:** You can use the `memcpy` function to copy the memory contents of one structure to another.
    
    ```c
    #include <stdio.h>
    #include <string.h>
    
    struct Point {
        int x;
        int y;
    };
    
    int main() {
        struct Point p1 = {10, 20};
        struct Point p2;
    
        // Assign values using memcpy
        memcpy(&p2, &p1, sizeof(struct Point));
    
        printf("Point: (%d, %d)\n", p2.x, p2.y);
    
        return 0;
    }
    ```
    
    Explanation: The `memcpy` function is used to copy the memory contents of `p1` to `p2`.
    

Choose the method that suits your needs and coding style. The choice may depend on factors such as performance, readability, and the specific requirements of your program.