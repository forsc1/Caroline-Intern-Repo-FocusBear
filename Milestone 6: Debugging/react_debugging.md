# Research Best Debugging Techniques for React

## What are the most common debugging techniques?

- Using console logs to inspect variables and state changes.
- Examine error and stack information to determine where an error is occurring.
- Set breakpoints to halt and check information.
- Investigate HTTP calls to recognise problems with API calls.
- Implement error boundaries to recognise and show alternative interfaces when problems occur during component rendering.
- Analyse components to recognise and address unncessary re-renders and slow performing areas.


## Which tools are most effective for React debugging?

- React DevTools:
This is because React DevTools allows developers to inspect the component hierarchy, props, state and hooks. Its Profiler also
helps identify components that render unnecessarily or take a significant amount of time to render.

- Chrome DevTools:
Chrome DevTools provides tools for inspecting console errors, monitoring network requests, debugging JavaScript and investigating CSS and layout issues.

- VS Code Debugger;
The VS Code debugger allows developers to set breakpoints, step through code execution and inspect variables directly within their development environment.

### Error Boundaries

Error boundaries catch rendering errors in descendant components and display fallback interfaces instead of allowing the entire application to crash. However, they do not generally catch errors in event handlers or asynchronous callbacks.

## How do you debug issues in large React codebases?

- Reproduce the issue consistently.
- Examine error messages and stack traces.
- Isolate the affected component or feature.
- Inspect the relevant props, state and dependencies.
- Investigate network requests if the issue involves an API.
- Use the React Profiler for performance-related issues.
- Review previous commits to identify potential regressions.
- Add regression tests after resolving the issue.

At Focus Bear, these techniques would be particularly useful when investigating issues with habit tracking, routine management, authentication and synchronisation between components and backend services.