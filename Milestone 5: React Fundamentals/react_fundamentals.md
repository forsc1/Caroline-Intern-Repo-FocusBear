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
