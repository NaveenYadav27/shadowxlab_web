

## Update YouTube and Telegram Social IDs

Updating the YouTube channel ID from `@ShadowXLab27` to `@shadowxLab-vyuh` and the Telegram ID from `@cybermastery27` to `@ShadowXLab27` across the entire website.

### Files to Update

**4 files** contain references that need changing:

1. **`src/components/layout/Footer.tsx`** (site-wide footer)
   - YouTube URL: `youtube.com/@ShadowXLab27` → `youtube.com/@shadowxLab-vyuh`
   - YouTube label: `YouTube @ShadowXLab27` → `YouTube @shadowxLab-vyuh`
   - Telegram URL: `t.me/cybermastery27` → `t.me/ShadowXLab27`
   - Telegram label: `Telegram @cybermastery27` → `Telegram @ShadowXLab27`

2. **`src/pages/Contact.tsx`** (contact page)
   - YouTube href and display value
   - Telegram href and display value

3. **`src/pages/Index.tsx`** (homepage)
   - YouTube URL in social links section

4. **`src/pages/Support.tsx`** (support page)
   - YouTube URL and display text
   - Telegram URL and display text

### Summary of Changes

| Platform | Old ID | New ID |
|----------|--------|--------|
| YouTube | `@ShadowXLab27` | `@shadowxLab-vyuh` |
| Telegram | `@cybermastery27` | `@ShadowXLab27` |

All URLs, display labels, and structured data references will be updated consistently across all pages.
