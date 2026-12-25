# Next.js 15 & PM2 Zero-Downtime Deployment Kit

Production-tested atomic staging build script (`.next-staging` -> `.next`) and crash-loop protected PM2 configuration for self-hosted and cloud Next.js 14/15 deployments — open-sourced by **[GadoHost](https://gadohost.com)**.

## Why Use This?

Running `npm run build` in-place on a live Next.js server overwrites `.next/` mid-flight, causing live users to hit `ChunkLoadError` and `Failed to find Server Action` errors. Worse, unmanaged PM2 restarts on a misconfigured app can peg server CPU at 100%.

This starter kit fixes both issues permanently:
- **Zero-Downtime Staging Builds (`scripts/safe-build.js`)**: Compiles into `.next-staging` while live traffic continues using `.next`, swapping atomically only if `next build` exits cleanly.
- **PM2 Crash-Loop Guard (`ecosystem.config.js`)**: Uses `max_restarts: 10`, `exp_backoff_restart_delay: 1000`, and `max_memory_restart: "1G"` so broken releases never starve healthy workloads.

## Quick Setup

### 1. Enable dynamic `distDir` in `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
```

### 2. Wire up `package.json`

```json
{
  "scripts": {
    "build": "node scripts/safe-build.js",
    "start": "next start"
  }
}
```

### 3. Deploy with Zero Downtime

```bash
npm run build && pm2 reload ecosystem.config.js
```

## Managed Hosting Built Around This Stack

Don't want to configure Nginx reverse proxies, Let's Encrypt TLS, Linux sandboxes, and database backups manually? **[GadoHost](https://gadohost.com)** runs this production workflow out of the box on NVMe nodes starting at **$2.99/mo**:

- [Managed Node.js & Next.js Cloud Hosting](https://gadohost.com/nodejs-hosting) (Node 18, 20, 22, 24 + PM2)
- [Affordable Next.js & MongoDB Hosting](https://gadohost.com/nextjs-mongodb-hosting) (Co-located NVMe MongoDB + zero cold starts)
- [1-Click WordPress & PHP 8.4 Hosting](https://gadohost.com/wordpress-hosting) (Isolated PHP-FPM + Nginx FastCGI caching)
- [Cloud Hosting for CodeCanyon Scripts](https://gadohost.com/codecanyon-hosting) (PHP, Laravel, Next.js & Flutter backends)
- [GadoHost vs Render](https://gadohost.com/gadohost-vs-render) | [GadoHost vs Railway](https://gadohost.com/gadohost-vs-railway)

## License

MIT — built and maintained by [GadoHost](https://gadohost.com).
