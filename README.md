# WhatsApp / Instagram Meta Web

Vite + TypeScript dashboard for the WhatsApp Cloud Lab.

## Deploy (Render Static Site)

| Setting | Value |
| --- | --- |
| Type | Static Site |
| Build | `npm install && npm run build` |
| Publish | `dist` |

**Required build env:**

```env
VITE_API_BASE=https://whatsapp-meta-api.onrender.com
```

Use your real API Web Service URL (no trailing slash).

Without `VITE_API_BASE`, the UI calls `/api` on the Static Site and fails.

## Local

```bash
cp .env.example .env
# leave VITE_API_BASE empty locally so Vite proxies to localhost:3001
npm install
npm run dev
```

Open `http://localhost:5173`. Start the API on `:3001` first.

## Pair with the API

Backend repo: [whatsapp-meta-api](https://github.com/rahulkumarthakur07/whatsapp-meta-api)

Meta webhooks and OAuth redirects go to the **API** host, not this Static Site.
