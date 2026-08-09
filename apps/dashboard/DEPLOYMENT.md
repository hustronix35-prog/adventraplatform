# 🚀 Deploying Adventra Dashboard

This guide explains how to deploy the **Dashboard** as a completely separate project (with its own URL) while **sharing the same database** with your main Adventra Web App.

## 1. Prerequisites
*   Ensure your `adventra-dashboard` code is pushed to its own GitHub repository (or a separate folder in a monorepo).
*   You should have your Vercel account ready.

## 2. Create a New Project in Vercel
1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** > **"Project"**.
3.  Import the repository containing your `adventra-dashboard` code.
    *   *Note: If it's in a subfolder, make sure to edit the "Root Directory" setting during import to point to `adventra-dashboard`.*

## 3. Configure Environment Variables (Crucial Step!)
This is how we link the two apps. They must check the same database.

Expand the **"Environment Variables"** section before clicking Deploy. You need to add the following:

### A. The Shared Database
*   **Key:** `DATABASE_URL`
*   **Value:** `[Copy this EXACTLY from your main Adventra Web App project settings]`
    *   *It usually looks like:* `postgresql://user:password@host.neon.tech/neondb?sslmode=require`
    *   *Why?* Both apps need to read/write to the same users, trips, and bookings.

### B. Authentication
*   **Key:** `NEXTAUTH_SECRET`
*   **Value:** Generate a new random string (e.g., use `openssl rand -base64 32` or just a long random password).
    *   *Note:* This can be different from the main app. It encrypts the *dashboard* sessions key.
*   **Key:** `NEXTAUTH_URL`
*   **Value:** Your dashboard's URL.
    *   *Initial Deploy:* You can leave this out or set it to `http://localhost:3000`. Vercel usually handles this automatically for previews, but for production, you should update this to your final Vercel URL (e.g., `https://adventra-dashboard.vercel.app`) once it's assigned.

## 4. Deploy!
Click **"Deploy"**.

## 5. Post-Deployment Verification
Once deployed:
1.  Go to your new Dashboard URL (e.g., `https://adventra-dashboard.vercel.app`).
2.  Log in with an **Organizer Account**.
    *   *Note:* If you haven't created an organizer yet, you might need to manually flip a user's role in the database or use a signup flow if enabled.
3.  Check the **Trips** or **Bookings** tab. You should see the *same data* as your main website.

## Troubleshooting
*   **Build Failures?** Check the "Logs" tab. If it's a database error, double-check your `DATABASE_URL`.
*   **Login Issues?** Ensure `NEXTAUTH_URL` matches the domain you are visiting.
