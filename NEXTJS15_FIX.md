# Next.js 15 Compatibility Fix

## Issue
Next.js 15 changed how `params` work in dynamic routes. In Next.js 15, `params` is now a Promise that must be awaited.

## Fix Applied

### Before (Next.js 14)
```typescript
interface PropertyDetailPageProps {
  params: {
    id: string
  }
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', params.id)
    .single()
}
```

### After (Next.js 15)
```typescript
interface PropertyDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { id } = await params
  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()
}
```

## Changes Made

1. **Updated `app/properties/[id]/page.tsx`**:
   - Changed `params` type from `{ id: string }` to `Promise<{ id: string }>`
   - Added `const { id } = await params` to await and destructure params
   - Updated all references from `params.id` to `id`

2. **Updated `package.json`**:
   - Updated Next.js version to `^15.0.0` to match the build environment

## Notes

- Client components using `useParams()` don't need changes (they work the same)
- Server components with dynamic routes must await `params`
- This change is backward compatible with Next.js 14 if you use optional chaining, but Next.js 15 requires the Promise type

## Testing

After applying this fix:
1. Run `npm install` to update dependencies
2. Run `npm run build` to verify the build succeeds
3. Test the property detail page to ensure it works correctly

