# CheerMeUp - Logo & Icon Setup Guide

## Logo Placement

### 1. **Main Logo (Hero / Header)**
- **File location:** `public/logo.svg` or `public/logo.png`
- **Recommended size:** 500x500px (for SVG) or 192x192px (for PNG)
- **Usage:** 
  - Currently using emoji ☀️ as placeholder in header and auth pages
  - Replace the emoji icons in components with your logo
  - Update: `src/app/layout.tsx` for favicon
  - Update: Meta tags for social sharing

### 2. **App Icon (Favicon & PWA)**
- **File location:** `public/icon.png`
- **Recommended size:** 192x192px (minimum), provide 512x512px version too
- **Formats needed:**
  - `public/icon.png` - 192x192px
  - `public/icon-512.png` - 512x512px
  - `public/favicon.ico` - 32x32px (classic favicon)

### 3. **Implementation Steps**

#### Step 1: Update Layout File
In `src/app/layout.tsx`, add/update the metadata:

```typescript
export const metadata: Metadata = {
  title: 'CheerMeUp - Meet & Connect',
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  manifest: '/manifest.json',
};
```

#### Step 2: Create PWA Manifest
Create `public/manifest.json`:

```json
{
  "name": "CheerMeUp",
  "short_name": "CheerMeUp",
  "description": "Meet people nearby for amazing experiences",
  "start_url": "/",
  "display": "standalone",
  "scope": "/",
  "background_color": "#ffffff",
  "theme_color": "#007aff",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-maskable-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "/icon-maskable-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ]
}
```

#### Step 3: Update Logo Usage in Components

**Login Page** (`src/app/login/page.tsx`):
```tsx
// Replace emoji with actual logo
<img src="/logo.svg" alt="CheerMeUp" className="w-24 h-24" />
```

**Profile Page** (`src/app/profile/page.tsx`):
```tsx
<img src="/icon.png" alt="Profile" className="w-16 h-16" />
```

**Main Page** (`src/app/page.tsx`):
```tsx
<img src="/icon.png" alt="CheerMeUp" className="w-12 h-12" />
```

### 4. **Design Recommendations**

- **Logo Style:** Modern, minimalist, friendly design
- **Color:** Should work well with iOS blue (#007aff) and gradients
- **Icon Shape:** Square with rounded corners (consistent with iOS)
- **Transparency:** Use transparent backgrounds for versatility
- **Scalability:** Test at 32px, 192px, and 512px sizes

### 5. **Naming Convention**

```
public/
  ├── logo.svg              (main logo - for light backgrounds)
  ├── logo-dark.svg         (dark variant)
  ├── icon.png              (universal icon 192x192)
  ├── icon-192.png          (PWA icon)
  ├── icon-512.png          (PWA icon large)
  ├── icon-maskable-192.png (adaptive icon)
  ├── icon-maskable-512.png (adaptive icon large)
  ├── favicon.ico           (classic favicon)
  └── manifest.json         (PWA manifest)
```

### 6. **Testing**

After adding logos:
1. Test favicon in browser tabs
2. Test PWA install (use DevTools)
3. Test icon display on mobile
4. Test in Lighthouse audit
5. Verify responsive scaling

### 7. **Files to Update**

- [ ] Create `public/logo.svg` (main logo)
- [ ] Create `public/icon.png` (192x192)
- [ ] Create `public/icon-512.png` (512x512)
- [ ] Create `public/favicon.ico`
- [ ] Update `src/app/layout.tsx` with metadata
- [ ] Create `public/manifest.json`
- [ ] Update component imports to use images instead of emojis

---

## Quick Start

1. **Save your logo files** to the `public/` folder
2. **Run the app** to test
3. **Update component files** to import and use the logo
4. **Test on mobile** and in browser

Happy branding! 🎨
