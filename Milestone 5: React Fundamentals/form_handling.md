# Handling Forms with Formik

## How does Formik simplify form management compared to handling state manually?

Formik automatically manages form state, validation errors, user interactions and submission handling. This reduces
the need to create individual state variables and event handlers for each input field, making complex forms easier
to maintain.

## What are the benefits of using Formik's validation instead of writing validation logic manually?

Formik's integration with Yup allows validation rules to be defined within a centralised schema. This improves
consistency, readability and maintainability while reducing duplicated validation logic. At Focus Bear, this could be useful when implementing registration forms, account settings and forms for configuring user habits and routines.