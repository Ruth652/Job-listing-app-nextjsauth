# Job Listing Platform

A job listing application built with Next.js, TypeScript, RTK Query, and Tailwind CSS. It fetches and displays jobs, with bookmarking available for authenticated users via NextAuth.

---

## ![default page](./screenshots/default-page.png)

### login-prompt

## ![loginpromt1 page](./screenshots/login-prompt1.png)

## ![loginpromt2 page](./screenshots/login-prompt2.png)

### login-page

## ![login page](./screenshots/login-page.png)

### opportunities list

## ![joblist page](./screenshots/joblist-page.png)

### opportunities description

## ![description page](./screenshots/description-page.png)

### bookmark page

## ![bookmarklist page](./screenshots/bookmarklist-page.png)

### jest-test

## ![jest-test](./screenshots/jest-test1.png)

### cypres-test

## ![cypress-test](./screenshots/cypress-test1.png)

## ![cypress-test](./screenshots/cypress-test2.png) ![cypress-test](./screenshots/cypress-test3.png)

---

## Technologies Used

- Nextjs
- NextAuth
- TypeScript
- Tailwind CSS
- RTK Query
- cypress
- Jest

---

## Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Ruth652/Job-listing-app-nextjsauth.git
   cd Job-listing-app-nextjsauth
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a .env file in the root of your project and add the following variables:**

   ```bash
   NEXTAUTH_SECRET=your_secret_key_here
   NEXTAUTH_URL=http://localhost:3000
   NEXT_PUBLIC_API_URL=https://your-backend-api-url.com

   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

## Improvements from the Previous Version

- Removed custom login with nextauth
- Added Bookmark functionality for easier access
