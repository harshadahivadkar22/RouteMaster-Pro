# Manual QA Testing Guide

Follow this checklist to comprehensively verify the RouteMaster Pro application before any production deployment.

## 1. Authentication & Security (Protected Routes)
- [ ] Attempt to manually navigate to `/dashboard` while logged out. Verify you are intercepted and redirected to `/login`.
- [ ] Log in as a 'User'. Attempt to navigate to `/admin`. Verify the `AccessDenied` (403) page renders.
- [ ] Log in as an 'Admin'. Attempt to navigate to `/admin`. Verify access is granted.
- [ ] Click 'Logout'. Verify you are immediately ejected to the homepage.

## 2. Layout & Nested Routing Stability
- [ ] Navigate to the `/dashboard`. Ensure the `DashboardLayout` (Navbar + Sidebar) renders properly.
- [ ] Click through the Dashboard nested routes (Overview, Analytics, Users, Reports, Settings). Verify that ONLY the inner `<Outlet />` content changes, while the Sidebar and Navbar remain perfectly static without flashing.
- [ ] Verify the `SystemHealthCard` actively updates when the window is resized.
- [ ] Open the `/profile` page. Test the tabbed routing (`/profile/account`, `/profile/security`). Ensure the URL updates correctly and the content crossfades smoothly.

## 3. Dynamic Parameter Extraction
- [ ] Navigate to the public Blog or Services list. Click a dynamic link (e.g., Service Alpha).
- [ ] Verify the URL updates to `/services/service-alpha`.
- [ ] Verify the `useParams` hook successfully extracts the ID and renders it on screen.

## 4. Error Handling & Edge Cases
- [ ] Type an invalid, non-existent URL (e.g., `/does-not-exist`). Verify the custom `404 NotFound` page renders.
- [ ] Simulate an offline state (use Chrome DevTools -> Network -> Offline). Verify the red `OfflineBanner` instantly drops down from the top of the screen. Re-enable network; verify it vanishes.
- [ ] Force a React runtime error (if debugging) to verify the `ErrorBoundary` gracefully catches the failure and provides a reload button.

## 5. Keyboard Shortcuts
- [ ] From anywhere in the app, press `Ctrl + D`. Verify you are instantly redirected to the Dashboard.
- [ ] Press `Ctrl + B`. Verify the sidebar toggles between collapsed and expanded states.
- [ ] Press `Esc`. Verify any open modals or mobile menus close immediately.

## 6. Responsiveness & Accessibility
- [ ] Shrink the browser width to 320px. Verify there is **zero horizontal scrolling** across all pages.
- [ ] Using only the `Tab` key, attempt to navigate through the Navbar, Sidebar, and Dashboard cards. Ensure a visible `focus:ring` highlights your current position.
