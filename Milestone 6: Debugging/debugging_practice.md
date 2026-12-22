# React Debugging Practice

## What was the issue?

The issue I recreated was the article's example 1 of directly mutating props. The child component modified an object held in
the parent component's state, causing the habit count to increase unexpectedly.

## What debugging method did you use?

I reproduced the issue by repeatedly clicking the increment button. I then used console logs to inspect the count before and after the child component modified the object.

## How did you resolve the problem?

I replaced the direct mutation with a separate variable that calculated the projected habit count without modifying the original object. This reinforced the importance of treating state and props as immutable in React. This demonstrates that unexpected state mutations could result in inaccurate habit completion statistics and inconsistent UI behaviour.