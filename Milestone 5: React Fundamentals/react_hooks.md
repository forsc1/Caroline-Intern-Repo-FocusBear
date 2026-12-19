# Understanding React Hooks

## useEffect

### When should you use useEffect instead of handling logic inside event handlers?

The `useEffect` hook should be used when a component needs to synchronise with an external system, such as an API or event handlers. Event handlers are more appropriate when logic is directly triggered by a specific user interaction, such as clicking a button or submitting a form.

### What happens if you don't provide a dependency array?

Without a dependency array, the effect runs after every committed render. This means that an empty dependency array runs the effect on mount, while an array containing dependencies causes the effect to rerun when those dependencies change.

### How can improper use of useEffect cause performance issues?

Unnecessary effect executions can cause repeated API requests, redundant calculations and additional renders. Updating state inside an incorrectly configured effect can also cause infinite render loops. Failing to clean up timers, subscriptions or pending requests can waste resources and cause unexpected behaviour.

## Creating the useEffect component 

I created a component that uses two effects. The first logs mounting and cleanup events. The second fetches API data when
the request counter changes. I used AbortController to cancel pending requests when the component unmounts or another request is initiated.

