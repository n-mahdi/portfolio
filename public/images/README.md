# Images Folder

This folder contains all the images used in your portfolio.

## Folder Structure

```
images/
├── profile/          # Profile/avatar images
│   └── avatar.jpg    # Your profile photo (recommended: 400x400px)
├── projects/         # Project screenshots/images
│   ├── project1.jpg
│   ├── project2.jpg
│   └── project3.jpg
└── README.md         # This file
```

## How to Add Images

1. **Profile Image**: Place your profile photo in `profile/` folder
   - Recommended size: 400x400px or larger (square)
   - Supported formats: .jpg, .jpeg, .png, .webp
   - Update in: `src/components/sections/Hero.tsx`

2. **Project Images**: Add screenshots to `projects/` folder
   - Recommended size: 800x600px or 1200x800px
   - Supported formats: .jpg, .jpeg, .png, .webp
   - Update in: `src/components/sections/Projects.tsx`

## Usage in Components

After adding images, reference them like this:

```tsx
// For profile image in Hero.tsx
<Image 
  src="/images/profile/avatar.jpg" 
  alt="Your Name" 
  width={350} 
  height={350} 
/>

// For project images in Projects.tsx
<Image 
  src="/images/projects/project1.jpg" 
  alt="Project Name" 
  width={800} 
  height={600} 
/>
```

## Image Optimization Tips

- Use `.webp` format for smaller file sizes
- Keep images under 500KB when possible
- Use descriptive filenames (e.g., `ecommerce-website.jpg` instead of `img1.jpg`)
