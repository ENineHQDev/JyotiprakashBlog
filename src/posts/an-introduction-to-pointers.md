---
title: "An introduction to pointers"
slug: "an-introduction-to-pointers"
date: "2024-01-30T02:31:57.397Z"
brief: "Pointers in C are a fundamental and powerful concept used for memory management. A pointer is essentially a variable that stores the memory address of another variable. This allows for direct access and manipulation of memory locations, which can lea..."
readTime: 12
tags:
  - "pointers"
  - "c programming"
tagSlugs:
  - "pointers"
  - "c-programming"
seoTitle: "An introduction to pointers"
seoDescription: "Pointers in C are a fundamental and powerful concept used for memory management. A pointer is essentially a variable that stores the memory address of another variable. This allows for direct access and manipulation of memory locations, which can lea..."
originalUrl: "https://blog.jyotiprakash.org/an-introduction-to-pointers"
---

Pointers in C are a fundamental and powerful concept used for memory management. A pointer is essentially a variable that stores the memory address of another variable. This allows for direct access and manipulation of memory locations, which can lead to more efficient and flexible programs.

**Key Concepts:**

1. **Address-of Operator (**`&`): This operator is used to obtain the memory address of a variable.
    
2. **Dereference Operator (**`*`): When applied to a pointer, it accesses the value stored at the pointer's memory address.
    
3. **Pointer Declaration**: Declaring a pointer involves specifying the data type it points to, e.g., `int *ptr;` declares a pointer to an integer.
    
4. **Pointer Initialization**: A pointer is usually initialized with the address of a variable, e.g., `ptr = &var;`.
    
5. **Null Pointer**: A pointer that doesn't point to any valid memory location. It's good practice to initialize unused pointers to `NULL`.
    

**Example: Swapping Two Numbers Using Pointers**

This example demonstrates how pointers can be used to swap the values of two variables. It's a basic yet practical illustration of how pointers allow functions to modify the actual values of variables passed to them.

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int num1 = 10;
    int num2 = 20;

    printf("Before swap: num1 = %d, num2 = %d\n", num1, num2);

    // Passing addresses of num1 and num2
    swap(&num1, &num2);

    printf("After swap: num1 = %d, num2 = %d\n", num1, num2);

    return 0;
}
```

In this code:

* The `swap` function takes two integer pointers as arguments.
    
* It swaps the values of the two integers pointed to by these pointers.
    
* In `main`, the addresses of `num1` and `num2` are passed to `swap`.
    
* The `swap` function then modifies the values at these addresses, effectively swapping them.
    

To understand the behavior of the swap function and the main function in the given code, it's crucial to delve into the concept of stack frames in C. Each function call in C creates a new stack frame in the stack memory, which is used to store local variables, arguments passed to the function, and other housekeeping information like the return address.

**Stack Frame Structure**

When a function is called, a stack frame is created with the following typical structure:

1. **Function Arguments**: Passed-in values or references.
    
2. **Return Address**: The address in the calling function to return execution after the function completes.
    
3. **Local Variables**: Variables declared within the function.
    
4. **Control Data**: Used by the operating system or runtime environment for various housekeeping tasks.
    

**Main Function Stack Frame**

In the `main` function:

* **Local Variables**: `num1` and `num2` are local to `main`. They are stored in the stack frame for `main`.
    
* **Function Call**: When `swap` is called, the addresses of `num1` and `num2` (`&num1`, `&num2`) are passed to it. These addresses are the actual arguments for the `swap` function.
    

**Swap Function Stack Frame**

In the `swap` function:

* **Function Arguments**: The parameters `int *a` and `int *b` are pointers, and they form part of the `swap` function's stack frame. When `swap` is called from `main`, the addresses of `num1` and `num2` are copied into `a` and `b`. It means `a` and `b` are now pointing to `num1` and `num2`, respectively.
    
* **Local Variables**: `temp` is a local variable of `swap`.
    

**Execution Flow**

1. **Before the Swap Call**: `num1` and `num2` in `main` have their respective values (10 and 20).
    
2. **On Swap Call**: The stack frame for `swap` is created above `main`'s frame. The values `&num1` and `&num2` (addresses of `num1` and `num2`) are passed to `swap` and copied into the pointer variables `a` and `b`.
    
3. **Inside Swap**:
    
    * Dereferencing `*a` gives access to `num1` and `*b` to `num2`.
        
    * The value at `*a` (value of `num1`) is copied to `temp`.
        
    * The value at `*b` (value of `num2`) is copied to `*a`.
        
    * `temp` (original value of `num1`) is copied to `*b`.
        
    * Thus, the values of `num1` and `num2` are swapped.
        
4. **After Swap Call**: The stack frame of `swap` is destroyed, and control returns to `main`. `num1` and `num2` in `main`'s frame now have their values swapped.
    

**Visualization**

```plaintext
[ Main Stack Frame ]
| num2 (20)       | <- Initially
| num1 (10)       | <- Initially
| Return Address  |
| ...             |

[ Swap Stack Frame ]
| temp (10)       | <- During execution
| b (&num2)       | <- Copy of address of num2
| a (&num1)       | <- Copy of address of num1
| Return Address  |
| ...             |
```

This detailed flow highlights the critical role of stack frames in managing function calls and local variables, and how pointers enable direct manipulation of memory locations across different stack frames.

Let's write a simple program that involves a structure and a function. This function will attempt to modify the structure's fields, but since the structure is passed by value, the changes won't be reflected in the main function. Here's how the program will be structured:

1. **Define a Structure**: Create a simple structure, for example, a `Point` structure with `x` and `y` as its members.
    
2. **Create a Function**: This function takes a structure of type `Point` as its parameter and attempts to modify its members.
    
3. **Main Function**: Initialize a `Point` variable, pass it to the function, and then display its values after the function call to demonstrate that they remain unchanged.
    

Here's the C program illustrating this:

```c
#include <stdio.h>

// Defining the Point structure
typedef struct {
    int x;
    int y;
} Point;

// Function to modify Point structure, passed by value
void modifyPoint(Point p) {
    p.x = 100; // Attempt to modify the Point's x
    p.y = 200; // Attempt to modify the Point's y
    printf("Inside modifyPoint: x = %d, y = %d\n", p.x, p.y);
}

int main() {
    Point pt = {10, 20}; // Initializing a Point

    printf("Before modifyPoint: x = %d, y = %d\n", pt.x, pt.y);
    modifyPoint(pt); // Passing Point by value
    printf("After modifyPoint: x = %d, y = %d\n", pt.x, pt.y);

    return 0;
}
```

In this program:

* The `modifyPoint` function modifies its parameter `p`, which is a copy of the `Point` structure passed to it.
    
* Changes made to `p` in `modifyPoint` do not affect the original `Point` instance `pt` in `main`.
    
* The output will show that the values of `pt` in the `main` function remain unchanged after the call to `modifyPoint`.
    

To understand why the values did not get updated in the main function in the provided C program, we need to delve into the details of what happens in the stack, specifically focusing on stack frames, local variables, and the concept of passing by value.

**Execution Flow in the Program**

Let's break down what happens in the stack when the `main` and `modifyPoint` functions are called:

#### 1\. Main Function Stack Frame

* When the program starts, a stack frame for `main` is created.
    
* **Local Variables in** `main` Stack Frame:
    
    * `Point pt` is allocated in this frame with `x = 10` and `y = 20`.
        

#### 2\. Calling modifyPoint

* When `modifyPoint` is called, a new stack frame is created for it.
    
* The `Point` structure `pt` is passed by value. This means the entire structure is copied byte-by-byte.
    

#### 3\. modifyPoint Function Stack Frame

* **Function Arguments in** `modifyPoint` Stack Frame:
    
    * The parameter `Point p` is a local copy of `pt`. Any changes made to `p` will only affect this local copy and not the original `pt` in `main`.
        
* `p.x` and `p.y` are modified to `100` and `200`, respectively. However, these changes are made to the copy of `pt` that exists within the `modifyPoint` stack frame.
    

#### 4\. Returning to Main

* After `modifyPoint` completes execution, its stack frame is destroyed, along with the local copy `p`.
    
* Control returns to the `main` function. The `main` function's stack frame is still intact with the original `pt` having `x = 10` and `y = 20`.
    
* Therefore, the changes made in `modifyPoint` are not reflected in `main`.
    

**Visualization**

```plaintext
[ Main Stack Frame ]
| pt (x=10, y=20)  | <- Remains unchanged throughout
| Return Address   |
| ...              |

[ modifyPoint Stack Frame ]
| p (x=100, y=200) | <- Local copy, modified within this frame
| Return Address   |
| ...              |
```

The crucial point here is that passing by value creates a separate copy of the data in the new function's stack frame. Modifications to this copy do not affect the original data in the caller's (here, `main`) stack frame, which explains why the values in `main` did not get updated.

To understand how passing a pointer to a structure allows changes to be reflected in the main function, we'll again examine the stack frames and the flow of execution in the modified program where we use pointers. The key difference here is the use of a pointer to pass the address of the structure, allowing direct manipulation of the original structure in memory.

**Stack and Stack Frames**

As before, each function call results in the creation of a stack frame. However, this time the content and interaction of these stack frames are different due to the use of pointers.

**Execution Flow in the Program**

#### 1\. Main Function Stack Frame

* When the program starts, a stack frame for `main` is created.
    
* **Local Variables in** `main` Stack Frame:
    
    * `Point pt` is allocated in this frame with `x = 10` and `y = 20`.
        

#### 2\. Calling modifyPoint

* When `modifyPoint` is called, a new stack frame is created for it.
    
* Instead of passing the whole structure, the address of `pt` (`&pt`) is passed. This is a pointer to `Point`.
    

#### 3\. modifyPoint Function Stack Frame

* **Function Arguments in** `modifyPoint` Stack Frame:
    
    * The parameter `Point *p` is a pointer, holding the address of `pt` from the `main` function.
        
* Modifications in `modifyPoint`:
    
    * When `p->x` and `p->y` are modified, it directly changes the `x` and `y` values of `pt` in the `main` stack frame because `p` points to `pt`.
        
* The `modifyPoint` function does not have a separate copy of the `Point` structure; it has a pointer that refers to the original structure in the `main` function.
    

#### 4\. Returning to Main

* After `modifyPoint` completes, its stack frame is destroyed, but the changes made to `pt` persist because they were made directly to the memory location where `pt` resides.
    
* Control returns to the `main` function. The `main` function's stack frame shows the updated values of `pt` (`x = 100` and `y = 200`).
    

**Visualization**

```plaintext
[ Main Stack Frame ]
| pt (x=100, y=200)| <- Updated via pointer in modifyPoint
| Return Address   |
| ...              |

[ modifyPoint Stack Frame ]
| p (&pt)          | <- Pointer to pt in main
| Return Address   |
| ...              |
```

In this case, the `modifyPoint` function directly accesses and modifies the contents of `pt` in the `main` function's stack frame through the pointer `p`. This direct access and modification via a pointer is why the changes are reflected in the `main` function after `modifyPoint` returns.

To illustrate passing an array to a function and modifying it, let's write a C program that includes a function to modify the elements of the array. In C, when you pass an array to a function, what you're actually passing is the address of the array's first element. Therefore, modifying the array within the function affects the original array in the calling function.

Let's use both `arr[i]` and `*(arr + i)` syntaxes to show that they are equivalent ways of accessing array elements.

Here's the C program:

```c
#include <stdio.h>

#define SIZE 5

// Function to modify the array
void modifyArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        arr[i] *= 2; // Using [] syntax
    }

    printf("Array inside function (using [] syntax): ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    for (int i = 0; i < size; i++) {
        *(arr + i) += 2; // Using *(arr + i) syntax
    }

    printf("Array inside function (using *(arr + i) syntax): ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int myArray[SIZE] = {1, 2, 3, 4, 5};

    printf("Original array: ");
    for (int i = 0; i < SIZE; i++) {
        printf("%d ", myArray[i]);
    }
    printf("\n");

    modifyArray(myArray, SIZE); // Passing the array to the function

    printf("Array after modification in main: ");
    for (int i = 0; i < SIZE; i++) {
        printf("%d ", myArray[i]);
    }
    printf("\n");

    return 0;
}
```

In this program:

* The `modifyArray` function is designed to modify the elements of the passed array.
    
* `arr[i]` and `*(arr + i)` are used interchangeably to demonstrate their equivalence.
    
* When the array `myArray` is passed to `modifyArray`, its address (specifically, the address of the first element) is passed. There's no need to use `&myArray`; `myArray` by itself suffices and refers to the address of the first element of the array.
    
* Any modifications made to the array within `modifyArray` directly affect `myArray` in the `main` function because they operate on the same memory location.
    
* After returning from `modifyArray`, the changes to the array are reflected in the `main` function, demonstrating that the array was indeed modified by the function.
    

To understand how passing an array to a function works in C and why modifications in the function affect the original array, let's analyze the stack frames and memory interactions.

In C, arrays are stored in contiguous memory locations. When you pass an array to a function, you are actually passing the address of the first element of the array, not a separate copy of the array.

**Execution Flow in the Program**

#### 1\. Main Function Stack Frame

* **Local Variables in** `main` Stack Frame:
    
    * `int myArray[SIZE]` is an array of integers. It's allocated in the stack frame for `main`, and the array elements are stored in contiguous memory locations.
        
* The array's name, `myArray`, acts as a pointer to its first element.
    

#### 2\. Calling modifyArray

* When `modifyArray` is called, a new stack frame is created for it.
    
* The argument `myArray` passed to `modifyArray` is essentially the address of the first element of `myArray`.
    

#### 3\. modifyArray Function Stack Frame

* **Function Arguments in** `modifyArray` Stack Frame:
    
    * The parameter `int arr[]` is a pointer to the first element of `myArray`. It doesn't allocate new memory for the array; it simply points to the original array's memory in the `main` function's frame.
        
* Modifications in `modifyArray`:
    
    * Any changes made using `arr[i]` or `*(arr + i)` directly affect the elements of `myArray` in the `main` stack frame.
        
    * Both `arr[i]` and `*(arr + i)` are different syntaxes for accessing the same memory location.
        

#### 4\. Returning to Main

* After `modifyArray` completes, its stack frame is destroyed, but since the modifications were made to the memory locations of `myArray`, the changes persist.
    
* Control returns to the `main` function, where the updated values of `myArray` can be seen.
    

**Visualization**

```plaintext
[ Main Stack Frame ]
| myArray[4] = 14  | <- Directly modified by modifyArray
| myArray[3] = 12  | <- Directly modified by modifyArray
| myArray[2] = 10  | <- Directly modified by modifyArray
| myArray[1] = 8   | <- Directly modified by modifyArray
| myArray[0] = 6   | <- Directly modified by modifyArray
| Return Address   |
| ...              |

[ modifyArray Stack Frame ]
| arr (points to myArray[0]) | <- Pointer to the first element of myArray
| size = 5                   |
| Return Address             |
| ...                        |
```

In this setup, `modifyArray` doesn't have a separate copy of the array; it operates on the original array in the `main` function's memory space. This direct manipulation of the array's memory is why the changes in `modifyArray` are reflected in the `main` function.