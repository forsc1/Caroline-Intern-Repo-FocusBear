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

## Optimizing Performance with useMemo

### How does useMemo improve performance?

useMemo improves performance because it caches the result of a calculation between renders. It does this by recalculating the value when its dependencies change, reducing unnecessary computational work. This hook is useful when processing large datasets and performing expensive operations on them.


### When should you avoid using useMemo?

It should generally be avoided for simple calculations where memoization provides little or no performance improvement.Unnecessary memoization can increase code complexity so its important to identify actual performance issues before using it.


### What happens if you remove useMemo from your implementation?

Without useMemo, the calculation runs every time the component re-renders, including when the highlight state changes. Whereas with useMemo, the calculation only needs to run again when the number limit changes. This hook could be useful when processing large collections of habit completion records or calculating user productivity statistics in Focus Bear.

## Preventing Unnecessary Renders with useCallback

### What problem does useCallback solve?

useCallback maintains a consistent function reference between renders until its dependencies change. This can prevent unnecessary re-renders when functions are passed as props to memoised child components.

### what you saw in React DevTools when you tested re-renders? Done looks like 1–3 sentences saying whether HabitButton re-rendered when you toggled the theme.

Using the React DevTools Profiler, I observed that toggling the theme caused the parent component to re-render without re-rendering HabitButton. This demonstrated how useCallback and memo can work together to prevent unnecessary renders.

The component is accessible through the Habit Tracker navigation link at the /callback route.

### How does useCallback work differently from useMemo?

useCallback memoises a function reference, whereas useMemo memoises the result of a calculation. Both can improve performance by avoiding unnecessary work during renders.

### When would useCallback not be useful?

useCallback may be unnecessary when a function is not passed to a memoised child component or used as a dependency in
another hook. Excessive memoisation can also introduce unnecessary complexity without meaningful performance benefits.