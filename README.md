# Three Arrows Legacy — Temporary Hosting Site

Lightweight landing page for **Three Arrows Legacy** while the main website is under development.

## Update Contact Info & Demat Link Manually

Edit [`config/site.ts`](./config/site.ts) directly:

- `dematAccountUrl`: Your official Open Demat Account URL
- `address`: Your office address
- `phone`: Your phone number

Alternatively, set these environment variables in your hosting dashboard (e.g. Vercel):

- `NEXT_PUBLIC_DEMAT_ACCOUNT_URL`
- `NEXT_PUBLIC_OFFICE_ADDRESS`
- `NEXT_PUBLIC_BUSINESS_PHONE`

## Local Development & Hosting

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
"# three-arrow-lagecy-upcomming" 
