# Introduction to Redux Toolkit

## When should you use Redux instead of useState?

Redux is useful when multiple components require access to shared application state, particularly when state management becomes complex. It also provides a centralised store and predictable state updates through actions and reducers, reducing the need to pass state through multiple levels of components. In comparison, useState is more suitable for local state
that is only relevant to an individual component, such as input fields or toggling a dropdown menu.

## Using Selectors in Redux Toolkit

### What are the benefits of using selectors instead of directly accessing state?

Selectors provide a reusable and centralised approach to extracting data from the Redux store. They reduce code duplication and prevent components from becoming unnecessarily dependent on the structure of the store. Furthermore, they can also derive values from existing state, reducing the need to store redundant information. 
