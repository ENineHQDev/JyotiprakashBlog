---
title: "Advanced Maths Functions"
slug: "advanced-maths-functions"
date: "2023-12-26T08:36:30.484Z"
brief: "Here's a list of important math functions in the C standard library along with sample code and explanations:

sqrt() - Square Root:

Calculates the square root of a number.



    #include <stdio.h>
    #include <math.h>

    int main() {
        dou..."
readTime: 2
tags:
  - "Maths"
  - "c-library"
  - "c programming"
tagSlugs:
  - "maths"
  - "c-library"
  - "c-programming"
series: "C Programming"
seriesSlug: "c-programming"
seoTitle: "Advanced Maths Functions"
seoDescription: "Here's a list of important math functions in the C standard library along with sample code and explanations:

sqrt() - Square Root:

Calculates the square root of a number.



    #include <stdio.h>
    #include <math.h>

    int main() {
        dou..."
originalUrl: "https://blog.jyotiprakash.org/advanced-maths-functions"
---

Here's a list of important math functions in the C standard library along with sample code and explanations:

1. **sqrt() - Square Root:**
    
    * Calculates the square root of a number.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double num = 25.0;
        double result = sqrt(num);
        printf("Square root of %.2f is %.2f\n", num, result);
        return 0;
    }
    ```
    
2. **pow() - Power:**
    
    * Calculates the power of a number.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double base = 2.0;
        double exponent = 3.0;
        double result = pow(base, exponent);
        printf("%.2f raised to the power of %.2f is %.2f\n", base, exponent, result);
        return 0;
    }
    ```
    
3. **fabs() - Absolute Value:**
    
    * Returns the absolute value of a floating-point number.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double num = -7.5;
        double result = fabs(num);
        printf("Absolute value of %.2f is %.2f\n", num, result);
        return 0;
    }
    ```
    
4. **ceil() - Ceiling:**
    
    * Rounds up to the nearest integer.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double num = 4.3;
        double result = ceil(num);
        printf("Ceiling of %.2f is %.2f\n", num, result);
        return 0;
    }
    ```
    
5. **floor() - Floor:**
    
    * Rounds down to the nearest integer.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double num = 4.7;
        double result = floor(num);
        printf("Floor of %.2f is %.2f\n", num, result);
        return 0;
    }
    ```
    
6. **sin(), cos(), tan() - Trigonometric Functions:**
    
    * Calculate sine, cosine, and tangent of an angle (in radians).
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double angle = 30.0;
        double radian = angle * (M_PI / 180.0);
        printf("sin(%.2f) = %.2f\n", angle, sin(radian));
        printf("cos(%.2f) = %.2f\n", angle, cos(radian));
        printf("tan(%.2f) = %.2f\n", angle, tan(radian));
        return 0;
    }
    ```
    
7. **log() - Natural Logarithm:**
    
    * Calculates the natural logarithm of a number.
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double num = 2.0;
        double result = log(num);
        printf("Natural log of %.2f is %.2f\n", num, result);
        return 0;
    }
    ```
    
8. **exp() - Exponential Function:**
    
    * Calculates the exponential function (e^x).
        
    
    ```c
    #include <stdio.h>
    #include <math.h>
    
    int main() {
        double exponent = 2.0;
        double result = exp(exponent);
        printf("e raised to the power of %.2f is %.2f\n", exponent, result);
        return 0;
    }
    ```
    

These are just a few examples of the many math functions available in the C standard library. Make sure to include the `<math.h>` header in your C program to use these functions.