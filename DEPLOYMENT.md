# QubeNexus Website & Menza Lead Platform — Local Run & Deployment Guide

## Architecture
- **Frontend**: React 18 + TypeScript + Vite 6 + Tailwind CSS v4 (`qubenexus/`)
- **Backend API**: ASP.NET Core .NET 10 (`D:\MenzaAPI\MenzaPOS.Api`)
- **Hosting Target**: GitHub Pages (`qubenexus.co.in` via `public/CNAME` and `.github/workflows/deploy.yml`)

## Environment Configuration
All runtime UI and API settings are configured through Vite environment files:
- [`.env.example`](.env.example) — template of all supported variables
- [`.env.development`](.env.development) — defaults for `npm run dev` (leaves `VITE_API_BASE_URL` blank so Vite proxies `/api` to `VITE_DEV_PROXY_TARGET=https://localhost:55438`)
- [`.env.production`](.env.production) — production build defaults (`VITE_API_BASE_URL=https://api.menzaapp.co.in`)
- `.env.local` (optional, git-ignored) — local overrides for developer machines

| Variable | Description | Default (dev) |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for `MenzaPOS.Api` | *(blank — uses Vite `/api` proxy)* |
| `VITE_DEV_PROXY_TARGET` | Target backend for Vite dev `/api` proxy | `https://localhost:55438` |
| `VITE_API_TIMEOUT_MS` | API request timeout (ms) | `15000` |
| `VITE_SITE_URL` | Canonical public URL | `http://localhost:5173` |
| `VITE_MENZA_APP_URL` | Live Menza guest/merchant portal URL | `https://www.menzaapp.co.in` |
| `VITE_GA4_MEASUREMENT_ID` | Google Analytics 4 ID (optional) | *(blank / disabled)* |
| `VITE_CONTACT_EMAIL` | Corporate contact email | `admin@qubenexus.co.in` |
| `VITE_CONTACT_PHONE` | Corporate phone number | `+91 81095 38213` |
| `VITE_OFFICE_ADDRESS` | Corporate office address | `Plot no 31, Sage Suncity Phase 2, Near Sahara Bypass, Bhopal 462033, India` |
| `VITE_MAPS_URL` | Google Maps URL for office | Google Maps link |

## Running Locally
1. **Start Backend API (`MenzaPOS.Api`)**:
   - Ensure `V36__Add_Website_Leads_And_Demo_Requests.sql` is applied to your target SQL Server database.
   - Run from `D:\MenzaAPI\MenzaPOS.Api`:
     ```powershell
     dotnet run --project D:\MenzaAPI\MenzaPOS.Api\MenzaPOS.Api.csproj -- "--KeyVault:VaultUri=<your-keyvault-name>"
     ```
     *(Omit the `--KeyVault:VaultUri` override if Azure Key Vault credentials are configured locally.)*
2. **Start React Frontend**:
   - Install Node.js LTS (v20 or v22) if not already installed: `winget install OpenJS.NodeJS.LTS`
   - Run from `D:\Qubenexus\qubenexus`:
     ```bash
     npm install
     npm run dev
     ```
   - Open `http://localhost:5173`.

## Production Build & GitHub Pages Deployment
- Run `npm run build` (`tsc -b && vite build`) to emit `dist/`.
- Pushing to `main` triggers `.github/workflows/deploy.yml`, which injects environment-scoped variables (`vars.VITE_*` from GitHub Environments `production`, `staging`, or `development`), builds `dist/`, and deploys `production` to GitHub Pages.
- **Required GitHub Repository Settings (`Settings → Pages`)**:
  1. Set **Build and deployment → Source** to **`GitHub Actions`** (not *Deploy from a branch*, which serves raw unbuilt files and clears custom domain when `CNAME` is inside `public/`).
  2. Under **Custom domain**, enter **`qubenexus.co.in`**, save, and enable **Enforce HTTPS**. (If hosting without a custom domain at `https://<user>.github.io/qubenexus/`, set `VITE_BASE_PATH=/qubenexus/` in the `production` GitHub Environment.)
- Client-side SPA routing on GitHub Pages uses `public/404.html` together with the redirect-restore script in `index.html`.
