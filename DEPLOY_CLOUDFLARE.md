# Deploying to Cloudflare Pages

This guide will help you deploy your Elite Properties Real Estate ERP to Cloudflare Pages.

## Prerequisites

1. A Cloudflare account (free tier works)
2. Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
3. Supabase project set up and database migration completed

## Deployment Steps

### Method 1: Deploy via Cloudflare Dashboard (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**
   - Make sure your code is in a Git repository
   - Push all changes to your repository

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Pages** > **Create a project**
   - Click **Connect to Git**
   - Select your Git provider and authorize Cloudflare
   - Choose your repository

3. **Configure Build Settings**
   - **Framework preset**: Next.js (Static HTML Export) or Custom
   - **Build command**: `npm run build:cloudflare`
   - **Build output directory**: `.vercel/output/static`
   - **Root directory**: `/` (leave as default)
   - **Node version**: 18 or higher

4. **Set Environment Variables**
   Click on **Environment variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://myivofrtdhotajywvdzo.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `your_anon_key`
   - `SUPABASE_SERVICE_ROLE_KEY` = `your_service_role_key` (if needed for server-side operations)

5. **Deploy**
   - Click **Save and Deploy**
   - Wait for the build to complete
   - Your site will be live at `https://your-project.pages.dev`

### Method 2: Deploy via Wrangler CLI

1. **Install Wrangler CLI**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```

3. **Build for Cloudflare**
   ```bash
   npm install
   npm run build:cloudflare
   ```

4. **Deploy**
   ```bash
   wrangler pages deploy .vercel/output/static --project-name=elite-properties-real-estate
   ```

## Build Configuration

The project is configured to build for Cloudflare Pages using `@cloudflare/next-on-pages`. This adapter:
- Converts Next.js server components to Cloudflare Workers
- Handles edge runtime compatibility
- Maintains Next.js App Router functionality

## Environment Variables

Make sure to set these in Cloudflare Pages dashboard:

### Production Environment
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (optional, for admin functions)

### Preview Environment (Optional)
You can set different values for preview deployments.

## Important Notes

### Image Optimization
- Next.js Image Optimization is disabled for Cloudflare Pages
- Images are served as static files
- Consider using Cloudflare Images or Supabase Storage for image optimization

### Server-Side Features
- Server Components work with Cloudflare Pages
- API Routes are converted to Cloudflare Workers
- Edge Runtime is used for better performance

### Limitations
- Some Next.js features may have limitations on Cloudflare Pages
- File system access is limited
- Server-side operations run on Cloudflare Workers

## Custom Domain

1. Go to your Cloudflare Pages project
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain name
5. Follow the DNS configuration instructions

## Troubleshooting

### Build Fails
- Check that all environment variables are set
- Verify Node version is 18 or higher
- Check build logs for specific errors

### Images Not Loading
- Verify image domains are in `next.config.js`
- Check that images are accessible from Supabase Storage
- Ensure image URLs are correct

### Database Connection Issues
- Verify Supabase URL and keys are correct
- Check Supabase project is active
- Verify RLS policies are set correctly

### Server Components Not Working
- Ensure `@cloudflare/next-on-pages` is installed
- Check that build command uses `build:cloudflare`
- Verify edge runtime compatibility

## Updating Your Deployment

### Automatic Deployments
- Cloudflare Pages automatically deploys on every push to your main branch
- Preview deployments are created for pull requests

### Manual Deployments
1. Go to Cloudflare Pages dashboard
2. Select your project
3. Click **Deployments**
4. Click **Retry deployment** or **Create deployment**

## Monitoring

- View deployment logs in Cloudflare Pages dashboard
- Check Analytics for traffic and performance
- Monitor errors in Cloudflare Dashboard

## Support

For issues with Cloudflare Pages:
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Next.js on Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [Cloudflare Community](https://community.cloudflare.com/)

For issues with this project:
- Check the main README.md
- Review SETUP.md for configuration
- Check FEATURES.md for feature documentation

