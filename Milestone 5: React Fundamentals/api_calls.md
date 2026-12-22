# Making API Calls with Axios

## Why is it useful to create a reusable Axios instance?

A reusable Axios instance centralises API configurations, including the base URL and timeout settings. This reduces code duplication and maintains consistency across different components that communicate with the same backend.

## How does intercepting requests help with authentication?

Request interceptors automatically attach authentication tokens before requests are sent to the server. This removes the need to manually configure authentication headers for each API call and centralises authentication logic. In production, token storage should also be evaluated carefully because local storage is accessible to JavaScript.

## What happens if an API request times out, and how can you handle it?

When an API request exceeds its configured timeout, Axios rejects the request with an error. This can be handled by displaying an appropriate error message and allowing the user to retry when safe to do so. At Focus Bear, this would be particularly important when handling authentication, payments and synchronising user activity data.