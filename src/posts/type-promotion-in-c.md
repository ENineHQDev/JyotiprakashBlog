---
title: "Type promotion in C"
slug: "type-promotion-in-c"
date: "2023-12-15T03:50:53.223Z"
updated: "2023-12-23T21:17:03.406Z"
brief: "Type promotion in C is a feature of the C language where smaller data types (such as char and short) are automatically converted (or \"promoted\") to a larger data type (such as int) when they are used in expressions, especially in arithmetic operation..."
readTime: 5
tags:
  - "type promotion"
  - "c programming"
tagSlugs:
  - "type-promotion"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Type promotion in C"
seoDescription: "Type promotion in C is a feature of the C language where smaller data types (such as char and short) are automatically converted (or \"promoted\") to a larger data type (such as int) when they are used in expressions, especially in arithmetic operation..."
originalUrl: "https://blog.jyotiprakash.org/type-promotion-in-c"
---

Type promotion in C is a feature of the C language where smaller data types (such as `char` and `short`) are automatically converted (or "promoted") to a larger data type (such as `int`) when they are used in expressions, especially in arithmetic operations. This is done to prevent data loss and to ensure that the operations are carried out on types that the processor handles more efficiently, which is typically the machine's word size.

Here are some examples of type promotion:

**Implicit Promotion in Arithmetic Operations:**

```c
#include <stdio.h>

int main() {
    char a = 'A'; // ASCII value for 'A' is 65
    int b = 5;

    // The char 'a' is promoted to an int before the operation.
    int result = a + b;

    printf("The result is %d\n", result); // Output will be 70
    return 0;
}
```

In the above example, the `char` variable `a` is promoted to an `int` before the addition operation is performed.

**Promotion in Mixed Type Expressions:**

```c
#include <stdio.h>

int main() {
    int a = 5;
    float b = 6.2;
    double c = 7.8;

    // 'a' is promoted to float for the operation with 'b', 
    // then the result (float) is promoted to double for the operation with 'c'.
    double result = a + b + c;

    printf("The result is %f\n", result); // Output will be a double value
    return 0;
}
```

In this example, `a` is first promoted to a `float` to match `b`, and then the result of `a + b` is promoted to a `double` to match `c`.

**Function Calls and Promotion:**

```c
#include <stdio.h>

void printValue(int val) {
    printf("The value is %d\n", val);
}

int main() {
    char a = 'Z'; // ASCII value for 'Z' is 90

    // 'a' is promoted to an int when passed to the function.
    printValue(a);

    return 0;
}
```

When `a` is passed to `printValue`, it is promoted to an `int`.

**Promotion in Conditional Expressions:**

```c
#include <stdio.h>

int main() {
    short a = 2000;
    short b = 3000;

    // The result of the conditional expression is promoted to an int.
    int max = (a > b) ? a : b;

    printf("The max is %d\n", max); // Output will be 3000
    return 0;
}
```

In the ternary conditional expression, the `short` values `a` and `b` are promoted to `int` before being compared and before the value is assigned to `max`.

**Important Points to Remember:**

* Type promotion is automatic in C, but it can sometimes lead to unexpected results if not properly understood, especially when dealing with signed and unsigned types.
    
* When performing operations between different types, the type with the lower rank is promoted to the type with the higher rank before the operation.
    
* In cases where unsigned types are involved, the promotions can be more complex due to the need to preserve the unsigned property of the values.
    

In C, type promotion follows a set of rules defined by the C standard, often referred to as the "usual arithmetic conversions." These rules determine how operands are converted so that they have a common type when evaluating an expression. Here's a more detailed look at what types can be promoted to what:

1. **Integer Promotion:**
    
    * Small integer types (`char`, `signed char`, `unsigned char`, `short`, `unsigned short`) can be promoted to `int` if an `int` can represent all the values of the original type.
        
    * If `int` cannot represent all the values (e.g., `unsigned short` might not fit into `int` on some systems), the value is promoted to `unsigned int`.
        
2. **Usual Arithmetic Conversions:** When an operator is applied to two operands that have different types, the following rules are applied in this order:
    
    * If one of the operands is of type `long double`, the other is converted to `long double`.
        
    * Otherwise, if one of the operands is `double`, the other is converted to `double`.
        
    * Otherwise, if one of the operands is `float`, the other is converted to `float`.
        
    * Otherwise, the integer promotions are performed on both operands.
        
    * After integer promotions, if the operands still have different types, then further conversions are performed to bring them to a common type.
        
    * If either operand is `unsigned long long`, the other is converted to `unsigned long long`.
        
    * Otherwise, if one operand is a `long long` and the other is `unsigned long`, the `unsigned long` is converted to `long long` if it can represent all the values of an `unsigned long`, otherwise both are converted to `unsigned long long`.
        
    * Otherwise, if one operand is `long long`, the other is converted to `long long`.
        
    * Otherwise, if either operand is `unsigned long`, the other is converted to `unsigned long`.
        
    * Otherwise, if one operand is `long`, the other is converted to `long`.
        
    * Otherwise, if either operand is `unsigned int`, the other is converted to `unsigned int`.
        
3. **Function Calls:**
    
    * In function calls, if an argument is of a type that is subject to integer promotion, the argument is promoted and passed to the function. For example, if a function parameter is of type `int`, and you pass a `char` as an argument, the `char` is promoted to `int` before the function call is made.
        
4. **Bitwise Operations:**
    
    * For bitwise operators like `&`, `|`, `^`, and `~`, integer promotions are applied to the operands before the operation.
        
5. **Assignment Operations:**
    
    * In assignments, the right-hand side is converted to the type of the left-hand side. If the left-hand side has a type that is not subject to integer promotion, no promotion occurs.
        

These rules ensure that arithmetic operations are performed on compatible types, which is essential for predictable behavior in C programs. Understanding these rules is important for avoiding subtle bugs that can arise from unintended promotions and conversions.