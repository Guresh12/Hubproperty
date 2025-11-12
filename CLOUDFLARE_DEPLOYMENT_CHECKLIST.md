# Cloudflare Pages Deployment Checklist

## Pre-Deployment Checklist

### 1. Code Preparation
- [ ] All code is committed to Git
- [ ] Code is pushed to GitHub/GitLab/Bitbucket
- [ ] All dependencies are in `package.json`
- [ ] `.env.local` is in `.gitignore` (never commit secrets!)

### 2. Supabase Setup
- [ ] Supabase project is created and active
- [ ] Database migration has been run (`lib/supabase/database.sql`)
- [ ] RLS policies are configured correctly
- [ ] Supabase URL and keys are ready
- [ ] Service role key is obtained (for admin functions)

### 3. Environment Variables
Prepare these values for Cloudflare Pages:
- [ ] `NEXT_PUBLIC_SUPABASE_URL` = `https://myivofrtdhotajywvdzo.supabase.co`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Your anon key
- [ ] `SUPABASE_SERVICE_ROLE_KEY` = Your service role key

### 4. Assets
- [ ] Logo is placed in `public/logo.png`
- [ ] Placeholder images are in place
- [ ] All images are accessible

## Deployment Steps

### Step 1: Connect Repository
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Pages** > **Create a project**
3. Click **Connect to Git**
4. Select your Git provider (GitHub/GitLab/Bitbucket)
5. Authorize Cloudflare to access your repositories
6. Select your repository

### Step 2: Configure Build Settings
- **Project name**: `elite-properties-real-estate` (or your preferred name)
- **Production branch**: `main` (or `master`)
- **Framework preset**: `Custom`
- **Build command**: `npm run build:cloudflare`
- **Build output directory**: `.vercel/output/static`
- **Root directory**: `/` (leave as default)
- **Node version**: `18` or higher

### Step 3: Set Environment Variables
1. Click **Environment variables** in the build settings
2. Add the following variables for **Production**:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://myivofrtdhotajywvdzo.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Your anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = Your service role key
3. Optionally add the same variables for **Preview** environment

### Step 4: Deploy
1. Click **Save and Deploy**
2. Wait for the build to complete (usually 2-5 minutes)
3. Check build logs for any errors
4. Once successful, your site will be live at `https://your-project.pages.dev`

### Step 5: Verify Deployment
- [ ] Site is accessible
- [ ] Homepage loads correctly
- [ ] Properties page loads
- [ ] Plots page loads
- [ ] Admin login works
- [ ] Database connections work
- [ ] Images load correctly
- [ ] Forms submit correctly

## Post-Deployment

### 1. Custom Domain (Optional)
1. Go to your Cloudflare Pages project
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain name
5. Follow DNS configuration instructions
6. Wait for DNS propagation

### 2. Create Admin User
1. Go to your Supabase dashboard
2. Navigate to **Authentication** > **Users**
3. Create a user or use existing user
4. Run this SQL in Supabase SQL Editor:
   ```sql
   UPDATE profiles 
   SET role = 'admin' 
   WHERE email = 'your-email@example.com';
   ```
5. Test admin login on your deployed site

### 3. Monitor
- [ ] Check Cloudflare Analytics
- [ ] Monitor error logs
- [ ] Test all features
- [ ] Verify database connections
- [ ] Check image loading

## Troubleshooting

### Build Fails
- Check build logs for specific errors
- Verify all environment variables are set
- Ensure Node version is 18+
- Check that all dependencies are in `package.json`

### Site Not Loading
- Verify build completed successfully
- Check that build output directory is correct
- Verify environment variables are set
- Check Cloudflare Pages logs

### Database Connection Issues
- Verify Supabase URL and keys are correct
- Check that Supabase project is active
- Verify RLS policies allow public access where needed
- Check Supabase logs for connection errors

### Images Not Loading
- Verify image URLs are correct
- Check that Supabase Storage buckets are public
- Verify image domains in `next.config.js`
- Check browser console for CORS errors

## Rollback

If something goes wrong:
1. Go to Cloudflare Pages dashboard
2. Click **Deployments**
3. Find the last working deployment
4. Click **Retry deployment** or **Create deployment**
5. Select the working deployment
6. Redeploy

## Support

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Next.js on Cloudflare](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [@cloudflare/next-on-pages](https://github.com/cloudflare/next-on-pages)

