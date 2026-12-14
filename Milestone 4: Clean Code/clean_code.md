# Understanding Clean Code Principles

Simplicity: Done by avoiding unnecessary complexity and using the simplest solution that meets the requirements.

Readability: Making sure to use meaningful variable and function names so other developers in my team can easily understand the code.

Maintainability: Making sure to structure the code so that my team members can modify and debug it easily.

Consistency: Follow established coding conventions and style guides across the repo.

Efficiency: Avoid unnecessary operations while ensuring that performance improvements do not introduce unnecessary
complexity.

## An example of messy code

```typescript
function calc(t: number, d: number) {
    let x = t * (d / 100);
    let y = t - x;
    return y;
}
```

This code is considered messy because it uses vague variable names, which makes its purpose difficult to understand without investigating the calculations. It also introduces unnecessary variables.

## Clean Code

```typescript
function calculateDiscountedPrice(
    price: number,
    discountPercentage: number
): number {
    const discount = price * (discountPercentage / 100);
    return price - discount;
}
```

This is fundamentally the same code except it is more readable as it uses more descriptive names and an explicit
return type. It also uses fewer variables. Through these changes, it is easier to understand the code's purpose without adding additional comments for explanations.

