# My First Next.js App

## Lab 1 Answers

1. **Why do we `await params` in Next.js 16?** Route parameters are provided as a promise, so the page awaits `params` to get the dynamic slug.
2. **When does `loading.tsx` show, and when does `error.tsx` show?** `loading.tsx` shows while route content is loading, while `error.tsx` shows when an error occurs in that route segment.
3. **Why must `error.tsx` start with `"use client"`?** An error boundary needs client-side React behavior to catch errors and run the interactive `retry` function.
