---
title: "Void pointers"
slug: "void-pointers"
date: "2023-12-31T01:32:34.030Z"
brief: "Void pointers in C are a type of pointer that can point to any data type. They are used for generic type handling in C programming. Here's a breakdown of their characteristics, uses, and pitfalls:
Characteristics of Void Pointers

Typeless: Void poin..."
readTime: 2
tags:
  - "void pointer"
  - "generics"
  - "c programming"
tagSlugs:
  - "void-pointer"
  - "generics"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Void pointers"
seoDescription: "Void pointers in C are a type of pointer that can point to any data type. They are used for generic type handling in C programming. Here's a breakdown of their characteristics, uses, and pitfalls:
Characteristics of Void Pointers

Typeless: Void poin..."
originalUrl: "https://blog.jyotiprakash.org/void-pointers"
---

Void pointers in C are a type of pointer that can point to any data type. They are used for generic type handling in C programming. Here's a breakdown of their characteristics, uses, and pitfalls:

### Characteristics of Void Pointers

1. **Typeless**: Void pointers do not have a data type associated with them. They can point to any data type, from an integer to a structure.
    
2. **Memory Allocation**: They are often used with memory allocation functions like `malloc()` and `free()`, which return and accept void pointers, respectively.
    

### Uses of Void Pointers

1. **Generic Functions**: They allow functions to be more generic. For example, the `qsort()` function in C uses void pointers to sort different data types.
    
2. **Memory Functions**: Functions like `memcpy()` use void pointers to copy any type of data.
    

### Generic Sorting Function

```c
#include <stdio.h>
#include <stdlib.h>

// Comparison function for integers
int compareInts(const void* a, const void* b) {
    return (*(int*)a - *(int*)b);
}

// Comparison function for floats
int compareFloats(const void* a, const void* b) {
    float diff = *(float*)a - *(float*)b;
    return (diff > 0) - (diff < 0);
}

// Generic sort function
void sort(void* array, size_t nItems, size_t size, int (*compare)(const void*, const void*)) {
    qsort(array, nItems, size, compare);
}

int main() {
    int intArr[] = {5, 1, 4, 2, 3};
    float floatArr[] = {2.5, 1.1, 3.7, 0.4, 2.0};

    size_t nIntItems = sizeof(intArr) / sizeof(intArr[0]);
    size_t nFloatItems = sizeof(floatArr) / sizeof(floatArr[0]);

    // Sorting integers
    sort(intArr, nIntItems, sizeof(intArr[0]), compareInts);
    printf("Sorted Integers: ");
    for(size_t i = 0; i < nIntItems; i++)
        printf("%d ", intArr[i]);
    printf("\n");

    // Sorting floats
    sort(floatArr, nFloatItems, sizeof(floatArr[0]), compareFloats);
    printf("Sorted Floats: ");
    for(size_t i = 0; i < nFloatItems; i++)
        printf("%.1f ", floatArr[i]);
    printf("\n");

    return 0;
}
```

Explanation:

* * Two comparison functions are defined: `compareInts` for integers and `compareFloats` for floats. The float comparison handles the possibility of floating-point imprecision.
        
    * The `sort` function is called twice: once for sorting an array of integers (`intArr`) and once for sorting an array of floats (`floatArr`).
        
    * The program demonstrates how void pointers in the `sort` function can be utilized to sort arrays of different data types using the appropriate comparison functions.
        

### Pitfalls of Using Void Pointers

1. **Type Safety**: Void pointers provide no information about the type of data they point to. This can lead to runtime errors if the pointer is incorrectly cast to the wrong type.
    
2. **Lack of Operations**: You cannot directly dereference or perform arithmetic on void pointers without casting them to another type.
    
3. **Debugging Difficulty**: Errors involving void pointers can be harder to diagnose because the compiler cannot check the types during compilation.