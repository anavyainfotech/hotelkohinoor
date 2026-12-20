This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Admin dashboard

The admin dashboard is available at `/admin`. Only accounts with the `ADMIN` role can access it.
It provides booking/payment review, room rates and listing controls, date blocks, contact enquiries,
operational metrics, hotel contact/UPI settings, and a password-change form that requires the current
password. Changes to room rates and listing status are used by the public room pages and booking APIs.

To create the first admin account, confirm that the local `DATABASE_URL` points to the intended database, then set these values in `.env.local`:

```env
ADMIN_EMAIL=kohinoorandsons@gmail.com
ADMIN_PASSWORD=your-private-password-at-least-16-characters
```

Keep `.env.local` private and do not commit it. Create or promote the account with:

```bash
npm run admin:create
```

The script stores only a bcrypt password hash. If an account with the configured email already exists, it is promoted to admin and its password is updated to `ADMIN_PASSWORD`. Bookings are confirmed when submitted. UPI payments remain pending until an admin verifies receipt in the hotel account and selects **Confirm received**; Pay at Hotel bookings remain due and are not marked paid. Admin cancellations can override the 24-hour limit; any refund must be handled separately.

After deploying the admin controls, run the additive database migration once against the intended
`DATABASE_URL`:

```bash
npm run admin:migrate
```

The migration creates the admin room overrides, date blocks, contact enquiry, site settings, content,
and audit tables without deleting existing booking or room records. The website's editorial page
copy and blog posts remain source-controlled; this dashboard currently manages operational settings
and contact/payment details rather than editing every page's text.

## Booking confirmation emails

Set these server environment variables in `.env.local` for local development, or in the Vercel project's Production environment for live bookings:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password-or-app-password
SMTP_FROM=bookings@example.com
```

Use a sender address approved by your SMTP provider. Port 587 uses STARTTLS. Port 465 uses implicit TLS. For Gmail, use `smtp.gmail.com`, the full Gmail address as the username, and an app password if the account supports it. Redeploy after changing production variables.

The confirmation goes to the guest email entered at checkout after a new booking is saved. UPI confirmations show payment as pending verification. Missing configuration or SMTP errors appear in server logs while the reservation remains saved. The app makes one delivery attempt per new booking.

## Guest email signup

Run `node scripts/migrate-guest-signup.mjs` against the website database before enabling signup.
For a production migration, provide the production `DATABASE_URL` in the command environment.

Run `node scripts/migrate-guest-password-reset.mjs` against the website database before enabling
guest password recovery. The reset flow uses the same SMTP configuration as signup.

Signup uses the same SMTP variables as booking emails and requires `NEXTAUTH_SECRET`.
With Resend SMTP, use `smtp.resend.com` on port 587, username `resend`, a Resend API key
as `SMTP_PASS`, and an `SMTP_FROM` address on a verified sending domain.

New guests enter their email, name, and password, then confirm a six-digit code.
Codes expire in 10 minutes, allow five attempts, and can be resent after one minute.
Existing guests can still sign in using their mobile number. Guests enter a contact
number at checkout.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
