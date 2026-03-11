---
title: "Build your arrays differently too!"
slug: "build-your-arrays-differently-too"
date: "2023-12-24T21:38:09.388Z"
brief: "In C, there are different ways to initialize arrays, both for single-dimensional and multi-dimensional arrays. Let's go through examples for both:
Single-dimensional arrays:
Method 1: Initializing at declaration:
#include <stdio.h>

int main() {
    ..."
readTime: 5
tags:
  - "array"
  - "Multidimensional Array"
  - "c programming"
  - "dynamic memory allocation"
tagSlugs:
  - "array"
  - "multidimensional-array"
  - "c-programming"
  - "dynamic-memory-allocation"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Build your arrays differently too!"
seoDescription: "In C, there are different ways to initialize arrays, both for single-dimensional and multi-dimensional arrays. Let's go through examples for both:
Single-dimensional arrays:
Method 1: Initializing at declaration:
#include <stdio.h>

int main() {
    ..."
originalUrl: "https://blog.jyotiprakash.org/build-your-arrays-differently-too"
---

In C, there are different ways to initialize arrays, both for single-dimensional and multi-dimensional arrays. Let's go through examples for both:

### Single-dimensional arrays:

#### Method 1: Initializing at declaration:

```c
#include <stdio.h>

int main() {
    // Method 1: Initializing at declaration
    int arr1[] = {1, 2, 3, 4, 5};
    
    // Accessing elements of arr1
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr1[i]);
    }
    
    return 0;
}
```

#### Method 2: Initializing after declaration:

```c
#include <stdio.h>

int main() {
    // Method 2: Initializing after declaration
    int arr2[5];
    arr2[0] = 1;
    arr2[1] = 2;
    arr2[2] = 3;
    arr2[3] = 4;
    arr2[4] = 5;
    
    // Accessing elements of arr2
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr2[i]);
    }
    
    return 0;
}
```

### Multi-dimensional arrays:

#### Method 1: Initializing at declaration:

```c
#include <stdio.h>

int main() {
    // Method 1: Initializing at declaration
    int matrix1[2][3] = {{1, 2, 3}, {4, 5, 6}};
    
    // Accessing elements of matrix1
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix1[i][j]);
        }
        printf("\n");
    }
    
    return 0;
}
```

#### Method 2: Initializing after declaration:

```c
#include <stdio.h>

int main() {
    // Method 2: Initializing after declaration
    int matrix2[2][3];
    matrix2[0][0] = 1;
    matrix2[0][1] = 2;
    matrix2[0][2] = 3;
    matrix2[1][0] = 4;
    matrix2[1][1] = 5;
    matrix2[1][2] = 6;
    
    // Accessing elements of matrix2
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix2[i][j]);
        }
        printf("\n");
    }
    
    return 0;
}
```

In both cases, method 1 is more concise and is often preferred, especially when the values are known at compile time. Method 2 is useful when the values need to be computed or assigned at runtime.

In C, you can assign values to array elements (indices) after initialization using various methods. Let's go through examples for both single-dimensional and multi-dimensional arrays:

### Single-dimensional arrays:

#### Method 1: Using the index directly:

```c
#include <stdio.h>

int main() {
    // Initializing array
    int arr[5] = {0};

    // Assigning values to indices after initialization
    arr[0] = 10;
    arr[1] = 20;
    arr[2] = 30;
    arr[3] = 40;
    arr[4] = 50;

    // Accessing and printing array elements
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }

    return 0;
}
```

#### Method 2: Using a loop to assign values:

```c
#include <stdio.h>

int main() {
    // Initializing array
    int arr[5] = {0};

    // Using a loop to assign values to indices after initialization
    for (int i = 0; i < 5; i++) {
        arr[i] = (i + 1) * 10;
    }

    // Accessing and printing array elements
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }

    return 0;
}
```

### Multi-dimensional arrays:

#### Method 1: Using nested loops:

```c
#include <stdio.h>

int main() {
    // Initializing 2D array
    int matrix[2][3] = {{0}};

    // Using nested loops to assign values to indices after initialization
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            matrix[i][j] = (i + 1) * (j + 1) * 10;
        }
    }

    // Accessing and printing 2D array elements
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```

In both single and multi-dimensional cases, you can assign values to indices after initialization using direct assignment or using loops, depending on your specific requirements. The examples provided illustrate these methods for better understanding.

In C, there are multiple ways to copy values from one array to another. Here are a few common methods along with code examples:

### Method 1: Using a Loop

```c
#include <stdio.h>

void copyArray(int source[], int destination[], int size) {
    for (int i = 0; i < size; i++) {
        destination[i] = source[i];
    }
}

int main() {
    int sourceArray[] = {1, 2, 3, 4, 5};
    int destinationArray[5];

    // Copying values using a loop
    copyArray(sourceArray, destinationArray, 5);

    // Printing the destination array
    for (int i = 0; i < 5; i++) {
        printf("%d ", destinationArray[i]);
    }

    return 0;
}
```

### Method 2: Using `memcpy` from `<string.h>` header

```c
#include <stdio.h>
#include <string.h>

int main() {
    int sourceArray[] = {1, 2, 3, 4, 5};
    int destinationArray[5];

    // Copying values using memcpy
    memcpy(destinationArray, sourceArray, sizeof(sourceArray));

    // Printing the destination array
    for (int i = 0; i < 5; i++) {
        printf("%d ", destinationArray[i]);
    }

    return 0;
}
```

### Method 3: Using Pointer Arithmetic

```c
#include <stdio.h>

int main() {
    int sourceArray[] = {1, 2, 3, 4, 5};
    int destinationArray[5];

    // Copying values using pointer arithmetic
    int *sourcePtr = sourceArray;
    int *destinationPtr = destinationArray;

    for (int i = 0; i < 5; i++) {
        *(destinationPtr + i) = *(sourcePtr + i);
    }

    // Printing the destination array
    for (int i = 0; i < 5; i++) {
        printf("%d ", destinationArray[i]);
    }

    return 0;
}
```

These are just a few examples of copying values from one array to another in C. The choice of method depends on factors such as simplicity, performance, and the specific requirements of your program. Note that when using `memcpy`, ensure that the destination array has enough space to accommodate the data being copied.

Here's an example that dynamically determines the size of the source array, allocates memory for the destination array, and then copies the values:

```c
#include <stdio.h>
#include <stdlib.h>

void copyDynamicArray(int *source, int **destination, int size) {
    // Allocate memory for the destination array
    *destination = (int *)malloc(size * sizeof(int));

    if (*destination == NULL) {
        printf("Memory allocation failed");
        exit(1);
    }

    // Copy values from source to destination
    for (int i = 0; i < size; i++) {
        (*destination)[i] = source[i];
    }
}

int main() {
    int sourceArray[] = {1, 2, 3, 4, 5};

    // Determine the size of the source array
    int size = sizeof(sourceArray) / sizeof(sourceArray[0]);

    // Declare a pointer for the destination array
    int *destinationArray;

    // Copy values using a dynamic approach
    copyDynamicArray(sourceArray, &destinationArray, size);

    // Printing the destination array
    for (int i = 0; i < size; i++) {
        printf("%d ", destinationArray[i]);
    }

    // Don't forget to free the dynamically allocated memory
    free(destinationArray);

    return 0;
}
```

In this example, the `copyDynamicArray` function takes a pointer to the source array, a pointer to a pointer for the destination array, and the size of the array. It dynamically allocates memory for the destination array using `malloc`, copies the values using a loop, and then frees the memory at the end of the program using `free`.