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

## Terminal Output

```text
(base) forsc1@MacBook-Pro-4 Caroline-Intern-Repo-FocusBear % npx eslint formatting_test.js

/Users/forsc1/Caroline-Intern-Repo-FocusBear/formatting_test.js
  1:1  error  Unexpected var, use let or const instead        no-var
  2:5  error  'age' is never reassigned. Use 'const' instead  prefer-const

✖ 2 problems (2 errors, 0 warnings)
  2 errors and 0 warnings potentially fixable with the `--fix` option.

(base) forsc1@MacBook-Pro-4 Caroline-Intern-Repo-FocusBear % npx eslint formatting_test.js --fix
npx prettier formatting_test.js --write
formatting_test.js 22ms
(base) forsc1@MacBook-Pro-4 Caroline-Intern-Repo-FocusBear % npx eslint formatting_test.js
(base) forsc1@MacBook-Pro-4 Caroline-Intern-Repo-FocusBear %
```

## Why is code formatting important?

Code formatting is important because it creates consistency, improving the readability of a repository. It also reduces unnecessary formatting discussions during code reviews.

## What issues did the linter detect?

In my testing file where I put my name and age as example variables, ESLint identified unnecessary uses of `var` and `let` where `const`could be used instead. In addition, Prettier also corrected inconsistent spacing and quotation marks.

## Did formatting the code make it easier to read?

I believe so. Formatting the code aided consistency which made it easier to follow. Moreover, I believe that automating this process at Focus Bear would help maintain consistent coding standards across contributions from different developers.