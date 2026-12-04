# My First Next.js App

## Lab 1 Answers

1. **Why do we `await params` in Next.js 16?**
-In Next.js 16, route parameters are asynchronous and `params` is provided as a promise. We await it before reading values such as the page's dynamic slug.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**
-`loading.tsx` appears while the route's page is waiting for content to finish loading. `error.tsx` appears when rendering in that route segment throws an error.

3. **Why must `error.tsx` start with `"use client"`?**
-Error boundaries need client-side React behavior so they can handle rendering errors and update the screen. The `"use client"` directive also lets the Retry button call the interactive `retry` function.
