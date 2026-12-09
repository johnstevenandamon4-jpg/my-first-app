# My First Next.js App

## Favorite Buttons

1. **Why do we `await params` in Next.js 16?**
-In Next.js 16, route parameters are asynchronous and `params` is provided as a promise. We await it before reading values such as the page's dynamic slug.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**
-`loading.tsx` appears while the route's page is waiting for content to finish loading. `error.tsx` appears when rendering in that route segment throws an error.

3. **Why must `error.tsx` start with `"use client"`?**
-Error boundaries need client-side React behavior so they can handle rendering errors and update the screen. The `"use client"` directive also lets the Retry button call the interactive `retry` function.

## Searchable Projects Page

1. **Which of your files are Client Components, and why?**
The search box file is a Client Component because it uses React state and handles typing as the search changes. The favorite button file is also a Client Component because it uses state and responds to button clicks.

2. **Why is your `/projects` page not a Client Component?**
The `/projects` page stays a Server Component because it reads the project data and creates the server-side page structure. It only passes the data to the smaller search component.

3. **How does the list get from the server page to the search box?**
The server page passes the `projects` array as a prop to `ProjectSearch`, and the client component receives that data to filter and render matching links.