# Cloudflare Pages Deployment - Quick Start

## Quick Deployment Steps

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) > Pages
   - Click **Create a project** > **Connect to Git**
   - Select your repository

3. **Configure Build Settings**
   - **Framework preset**: Custom
   - **Build command**: `npm run build:cloudflare`
   - **Build output directory**: `.vercel/output/static`
   - **Node version**: 18

4. **Add Environment Variables**
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://myivofrtdhotajywvdzo.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Your anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = Your service role key (optional)

5. **Deploy**
   - Click **Save and Deploy**
   - Your site will be live in a few minutes!

## Local Testing

Test the Cloudflare build locally:

```bash
# Install dependencies
npm install

# Build for Cloudflare
npm run build:cloudflare

# Preview locally (requires wrangler)
npx wrangler pages dev .vercel/output/static
```

## Important Notes

- The build uses `@cloudflare/next-on-pages` to convert Next.js to Cloudflare Workers
- Server Components work on Cloudflare's edge runtime
- Images are served as static files (no Next.js Image Optimization)
- All environment variables must be set in Cloudflare Pages dashboard

## Troubleshooting

If build fails:
1. Check that all environment variables are set
2. Verify Node version is 18+
3. Check build logs for specific errors

For detailed instructions, see `DEPLOY_CLOUDFLARE.md`

