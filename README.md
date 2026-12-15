# Scholarship Scheme Checker

A browser-native **Scholarship Eligibility Checker, Document Portal, and Application Manager** powered by React, TypeScript, Tailwind CSS, and `localStorage` persistence.

## Features

- **Instant Local Demo Login & Signup**:
  - Sign in on `/login` with any email and password, or register via `/signup` and verify via `/verify-email`.
  - Admin console at `/admin-login` works with any email and password (or `admin@scholarship.com` / `Admin@123`).
- **7-Point Scholarship Eligibility Checker (`/checker`)**:
  - Evaluates Category, Annual Family Income, Academic Percentage, Course, Gender/Girl Student, Domicile State, and Disability rules against the scholarship directory stored in `localStorage`.
  - Requires Marks Card, Income Certificate, and Aadhar Card uploads (PDF/JPG/PNG, max 5 MB each), masks Aadhar (`XXXX-XXXX-1234`), and breaks down both **Eligible** and **Not Eligible** schemes.
- **Student & Admin Dashboards (`/dashboard`, `/my-applications`, `/admin-dashboard`)**:
  - Full application lifecycle (`Documents Pending` → `Documents Verified` → `Approved` / `Rejected`), re-upload support for rejected applications, client-side **Result PDF** downloads, and full Scholarship CRUD in the Admin console.

## Run Locally

```bash
npm install
npm run dev
```
