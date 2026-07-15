# Vercel Deployment Guide

RouteMaster Pro is a Single Page Application (SPA) built using Vite and React Router DOM. It requires specific rewrite rules during deployment so the server knows to redirect all deep-links back to `index.html` where React Router can handle them natively. Vercel handles this out-of-the-box perfectly for Vite.

## Step 1: Prepare the Repository
Ensure all code is committed and pushed to your target branch (usually `main`) on GitHub.

## Step 2: Vercel Configuration
1. Navigate to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New... -> Project**.
3. Locate the RouteMaster Pro repository in the list and click **Import**.
4. In the **Configure Project** modal, confirm the following settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. *(Optional)* Add any Environment Variables required in the future here.
6. Click **Deploy**.

## Step 3: Deployment Verification
Vercel will fetch the repository, install dependencies, run the production build, and assign a unique URL. 

Once the status turns **Ready**, click the URL and test the routing:
1. Ensure the homepage loads correctly.
2. Log in and verify that the `localStorage` authentication persists across refreshes.
3. Attempt to deep-link directly to a nested route (e.g., manually type `/dashboard/analytics` in the address bar). It should load immediately without returning a 404 error.

> **Note on 404s**: If deploying to a different platform (like Netlify), you MUST create a `_redirects` file in your `public` folder containing `/* /index.html 200` to prevent deep-link 404 errors. Vercel automatically manages this for Vite applications.
