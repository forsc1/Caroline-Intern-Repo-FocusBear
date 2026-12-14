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


## Writing Small, Focused Functions

### Original Code

Source: [Express.js 3.21.2 - utils.js](https://app.unpkg.com/express@3.21.2/files/lib/utils.js)

The original `acceptParams()` function is responsible for splitting HTTP header values, extracting parameters, determining their quality weighting and constructing the returned object. Combining these responsibilities makes the function more difficult to maintain and test independently.

### Refactored Code

```javascript
function parseParameters(parts) {
  let quality = 1;
  const params = {};

  for (const part of parts) {
    const [name, value] = part.split(/ *= */);

    if (name === 'q') {
      quality = parseFloat(value);
    } else {
      params[name] = value;
    }
  }

  return { quality, params };
}

function acceptParams(header, index) {
  const [value, ...parts] = header.split(/ *; */);
  const { quality, params } = parseParameters(parts);

  return {
    value,
    quality,
    params,
    originalIndex: index,
  };
}
```

### Why is breaking down functions beneficial?

Breaking down functions is beneficial because it improves readability and maintainability for the code. It also aids debugging and unit testing because individual responsibilities can be tested independently.



### How did refactoring improve the structure of the code?

Refactoring the code helped seperate parameter parsing from the main function, this made `acceptParams()` easier to understand because you don't have to interpret the implementation details of parameter parsing. Furthermore, it also allowed `parseParameters()` to be tested independently. I believe that in a collaborative environment like Focus Bear, this approach would make it easier for developers to understand and modify unfamiliar sections of the codebase.


## Naming Variables & Functions

### Original Code (Created using AI)

```javascript
function check(u, h) {
  const c = h.filter(x => x.userId === u && x.completed);
  return c.length;
}
```

### Refactored Code

```javascript
function countCompletedHabits(userId, habits) {
  const completedHabits = habits.filter(
    habit => habit.userId === userId && habit.completed
  );

  return completedHabits.length;
}
```

### What makes a good variable or function name?

A good variable or function name is mainly descriptive and concise, making sure it accurately communicates the purpose without requiring additional explanation.



### What issues can arise from poorly named variables?

Some issues that can arise are that it can cause incorrect assumptions from your team members who review your code, which can lead to implementation errors and therefore decrease productivity. This is particularly relevant in larger codebases as it's easier to cause confusion and introduce more complexity to code reviews.

### How did refactoring improve code readability?

I refactored the code by replacing vague names with descriptive ones that made the purpose of the function immediately apparent without changing the behaviour of the code itself. I believe this is important at Focus Bear, as developers need to understand and maintain code written by other team members.

## Refactoring Code for Simplicity



Source: [Refactoring Techniques](https://refactoring.guru/refactoring/techniques)

### Original Code

Example generated by AI based on Focus Bear's function:

```javascript
function startFocusSession(user, duration) {
  if (user) {
    if (user.isLoggedIn) {
      if (duration > 0) {
        return 'Focus session started';
      } else {
        return 'Invalid duration';
      }
    } else {
      return 'User is not logged in';
    }
  } else {
    return 'User not found';
  }
}
```

### Refactored Code

```javascript
function startFocusSession(user, duration) {
  if (!user) return 'User not found';
  if (!user.isLoggedIn) return 'User is not logged in';
  if (!(duration > 0)) return 'Invalid duration';

  return 'Focus session started';
}
```

### What made the original code complex?

The original code was complex because it contained multiple nested conditional statements and unneccesary else blocks that diluted the code. This makes the flow of reading the code more difficult even though the functionality works and is a relatively simple task. 

### How did refactoring improve it?

To improve the code, I researched guard clauses and added that to it. Guard clauses reduced nesting and removed unnecessary else statements while preseving the original functionality. Applying this technique to my work at Focus Bear will be useful in tasks such as implementing user input validation and authentication checks. 


## Avoiding Code Duplication

### DRY Principle

This principle is made to encourage developers to avoid duplicating logic throughout a codebase. Implementing reuseable code helps maintain consistency and efficiency within a codebase, and optimises runtime. It also helps decrease the number of places that need updating when requirements change.

### Original Code

Example generated by AI that is based off of Focus Bear's functionality:

```javascript
function displayMorningProgress(completed, total) {
  const progress = (completed / total) * 100;
  return `Morning progress: ${progress.toFixed(1)}%`;
}

function displayEveningProgress(completed, total) {
  const progress = (completed / total) * 100;
  return `Evening progress: ${progress.toFixed(1)}%`;
}
```

### Refactored Code

```javascript
function displayProgress(routine, completed, total) {
  const progress = (completed / total) * 100;
  return `${routine} progress: ${progress.toFixed(1)}%`;
}

console.log(displayProgress('Morning', 3, 5));
console.log(displayProgress('Evening', 4, 5));
```

### What were the issues with duplicated code?

In the original example, both functions performed the same calcuation and formatted their results similarly. This means if the functionality of the code needed to be changed, both functions would require changes, decreasing work efficiency. This would also increase the chances of bugs in the code.

### How did refactoring improve maintainability?

Refactoring the code improved maintainability by putting the calculation into a single function. This would be beneficial at Focus Bear when implementing shared functionality across different habits and UI components.

## Commenting & Documentation

### Poorly Commented Code

Example generated by AI:

```javascript
// Function to calculate time
function calculateRemainingTime(duration, elapsed) {
  // Subtract elapsed from duration
  const remaining = duration - elapsed;

  // Return maximum value
  return Math.max(0, remaining);
}
```

### Improved Comments

```javascript
function calculateRemainingTime(duration, elapsed) {
  const remaining = duration - elapsed;

  // Prevent the timer from displaying negative values
  // after a focus session has ended.
  return Math.max(0, remaining);
}
```

### When should you add comments?

Comments should be added when the reasoning behind an implementation is not automatically apparent to the code reviewer. Comments are necessary for explaining complex algorithms and important design decisions in a codebase.


### When should you avoid comments and instead improve the code?

You should avoid commments and improve the code instead when the comments simply repeat what the code does instead of provide a useful explaination, especially when the comments are just used to compensate for unclear variable or function names or even overly complex logic. In these situations, improving the code readability also reduces the risk of outdated comments that mislead other developers in your team.

