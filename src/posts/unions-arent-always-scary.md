---
title: "Unions aren't always scary!"
slug: "unions-arent-always-scary"
date: "2023-12-19T06:53:37.023Z"
updated: "2023-12-23T21:15:37.482Z"
brief: "Unions in C are user-defined data types that allow different data members to share the same memory space. They are particularly useful when dealing with situations where different data members need to occupy the same memory space at different times, ..."
readTime: 1
tags:
  - "Union"
  - "c programming"
tagSlugs:
  - "union"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Unions aren't always scary!"
seoDescription: "Unions in C are user-defined data types that allow different data members to share the same memory space. They are particularly useful when dealing with situations where different data members need to occupy the same memory space at different times, ..."
originalUrl: "https://blog.jyotiprakash.org/unions-arent-always-scary"
---

Unions in C are user-defined data types that allow different data members to share the same memory space. They are particularly useful when dealing with situations where different data members need to occupy the same memory space at different times, effectively conserving memory resources.

Here's a simple situation where a union can be used: Let's say you are working on a system that needs to store the temperature of a location, which can be represented in either Celsius or Fahrenheit. Instead of using separate variables for Celsius and Fahrenheit, you can use a union to store the temperature in a single memory location, switching between Celsius and Fahrenheit as needed.

Here's a sample code with comments to illustrate this situation:

```c
#include <stdio.h>

// Define a union to store temperature in Celsius and Fahrenheit
union Temperature {
    float celsius;
    float fahrenheit;
};

int main() {
    union Temperature temp;

    // Store temperature in Celsius
    temp.celsius = 28.5;
    printf("Temperature in Celsius: %.2f\n", temp.celsius);

    // Switch to Fahrenheit and store temperature
    temp.fahrenheit = (temp.celsius * 9 / 5) + 32;
    printf("Temperature in Fahrenheit: %.2f\n", temp.fahrenheit);

    return 0;
}
```

In this example, the union `Temperature` allows us to store the temperature in either Celsius or Fahrenheit using the same memory location. We can easily switch between the two representations based on our requirements.