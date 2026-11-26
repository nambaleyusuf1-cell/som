# SOM Exchange Demo

React + Vite frontend prototype for estimating USDT/UGX exchange values and previewing an exchange-request flow. **Demo only:** no crypto wallet, live market-rate API, backend, or Mobile Money payout is connected.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org
2. Extract this folder and open a terminal inside it.
3. Run:

```bash
npm install
npm run dev
```

4. Open the localhost URL Vite prints, usually http://localhost:5173.

## Deploy the demo on Vercel

1. Create a GitHub account and a new repository.
2. Upload the contents of this project folder to the repository.
3. Sign in at https://vercel.com, choose **Add New Project**, and import the repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Click Deploy. Vercel will provide a public preview URL.

You can deploy this demo without adding API keys. Do not enable real payments or collect customer financial details in this demo.

## Before any real exchange functionality

- Obtain legal/compliance advice and verify current Ugandan requirements and permissions.
- Select authorized, compliant crypto and Mobile Money partners.
- Implement server-side pricing, quote expiry, transaction records, authentication, role-based admin access, rate limiting, audit logs, and fraud controls.
- Never place private keys, provider secrets, or privileged API credentials in frontend code.
- Replace demo-only request handling and sample pricing; test end-to-end in sandbox environments first.
