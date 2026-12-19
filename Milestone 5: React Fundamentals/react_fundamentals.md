# Understanding Components & Props

## React Functional Component

```jsx
import React from 'react';

const HelloWorld = ({ name }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
    </div>
  );
};

export default HelloWorld;
```

## Passing the Name Prop

```jsx
<HelloWorld name="Focus Bear" />
```


## Why are components important in React?

Components are the core building blocks of React that allow developers to break down user interfaces into smaller, reusable
and independent pieces of code. This improves readability and maintainability across an application. Props allow components to receive dynamic data, making them more flexible and reusable.


# Setting up a React Project with Tailwind CSS

## What challenges did you face during the setup?

I had trouble navigating the Tailwind CSS and experimented with different Tailwind utility classes to improve the colour contrast and readability of the page, using a warmer colour palette inspired by Focus Bear. Overall, setting up React with Vite and Tailwind CSS was relatively straightforward once the configuration was correct.

## Handling State & User Input

### What happens if we modify state directly instead of using setState?

When you directly modify the state, it does not notify React that the state has changed, meaning the component may not re-render and the user interface can display outdated information. Therefore, using the state setter function, such as `setCount`, schedules a state update and allows React to re-render the component with the updated value. This is particularly relevant to Focus Bear when dynamically displaying habit completion counts and timers. And can also be used when implementing user progress UI features.

## Styling with Tailwind CSS

### What are the advantages of using Tailwind CSS?

Tailwind CSS allows developers to style components directly using utility classes without maintaining separate CSS files, this allows for more efficient coding and repo organisation.  With an application, reusable components with consistent Tailwind styling could help maintain a cohesive user interface, which is important for FocusBear.

### What are some potential pitfalls?

A potential pitfall may be using numerous utility classes, as this can make JSX more cluttered and difficult to read. Developers also need to familiarise themselves with Tailwind's naming conventions. Furthermore, repeated combinations of utility classes can introduce code duplication. Creating reusable components, such as the Button component in this exercise, helps address this issue.

## Working with Lists & User Input

### What are some common issues when working with lists in React?

- Missing or duplicate keys can prevent React from reliably identifying individual list items.
- Using array indexes as keys can cause unexpected behaviour when items are removed or reordered.
- Directly mutating state arrays can prevent React from correctly detecting changes and re-rendering components.
- Insufficient input validation can allow empty or invalid entries to be added to a list.

In my habit list component, I addressed these issues by generating unique IDs, updating state immutably using the
spread operator and validating user input before adding new habits.

## Navigation with React Router

### What are the advantages of client-side routing?

Client-side routing allows users to navigate between pages without requiring the browser to reload the entire application.This provides a faster and smoother user experience while reducing unnecessary requests to the server. React Router
also supports organising pages into separate components which benefits efficient code production. I believe that at Focus Bear, client-side routing could enable seamless navigation between different sections of the application, such as the dashboard and the user profile.