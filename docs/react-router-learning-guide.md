# React Router Mastery: Learning Guide

This guide breaks down the core concepts of React Router DOM utilized heavily throughout RouteMaster Pro.

## 1. BrowserRouter vs HashRouter
- **`BrowserRouter`**: Uses the HTML5 History API (`pushState`, `replaceState`) to keep your UI in sync with the URL. It creates clean URLs (e.g., `yourdomain.com/about`). It requires server configuration so that a hard refresh redirects back to `index.html`.
- **`HashRouter`**: Uses the hash portion of the URL (e.g., `yourdomain.com/#/about`). It is extremely useful for static file hosting where you have no control over the server, but is generally discouraged for modern SEO-friendly applications. We strictly use `BrowserRouter` in this project.

## 2. Routes & Route
- **`<Routes>`**: Examines its children `<Route>` elements to find the best match and renders that branch of the UI.
- **`<Route>`**: Connects a `path` (the URL string) to an `element` (the React Component to render).

## 3. The Power of `<Outlet />` (Nested Routing)
When a parent route has child routes, it must dictate *where* those child routes should be injected. This is the exact purpose of the `<Outlet />` component.

```jsx
// AppRoutes.jsx
<Route path="/dashboard" element={<DashboardShell />}>
  <Route path="analytics" element={<AnalyticsPage />} />
</Route>

// DashboardShell.jsx
const DashboardShell = () => (
  <div>
    <Sidebar />
    <main>
      <Outlet /> {/* <AnalyticsPage /> is injected right here! */}
    </main>
  </div>
);
```
**Why do this?** Because when you navigate from `/dashboard/analytics` to `/dashboard/users`, the `DashboardShell` (and the Sidebar) **never unmounts**. Only the content inside the `<Outlet />` swaps out, saving massive amounts of performance overhead.

## 4. Protected Routes
React Router does not have built-in authentication. A Protected Route is simply a custom wrapper component that checks your global state before rendering its children.

```jsx
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth(); // Check Global Context
  
  if (!user) {
    return <Navigate to="/login" replace />; // Force Redirection
  }
  
  return children; // Render the requested route
};
```

## 5. Dynamic Routing (`useParams`)
Dynamic routing allows you to define a route that accepts variables.
- Route Definition: `<Route path="/profile/:userId" element={<Profile />} />`
- URL Visited: `yourdomain.com/profile/99`

Inside the `Profile` component, you extract the ID using the `useParams` hook:
```jsx
import { useParams } from 'react-router-dom';

const Profile = () => {
  const { userId } = useParams(); // Returns "99"
  return <h1>Viewing Profile for User #{userId}</h1>;
}
```

## 6. Programmatic Navigation (`useNavigate`)
Sometimes you need to trigger a route change via JavaScript (e.g., after an API call succeeds or via a keyboard shortcut) rather than clicking a `<Link>`.

```jsx
import { useNavigate } from 'react-router-dom';

const LoginButton = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    await loginService();
    navigate('/dashboard'); // Instantly redirect
  }
  
  return <button onClick={handleLogin}>Log In</button>;
}
```
