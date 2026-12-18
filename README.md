# My Portfolio

A modern, responsive portfolio website built with Next.js, React, and TypeScript.

## Features

- ⚡ **Next.js 14** - Fast, modern React framework
- 🔷 **TypeScript** - Type-safe code
- 🎨 **CSS Modules** - Scoped, maintainable styles
- 📱 **Fully Responsive** - Looks great on all devices
- ✨ **Smooth Animations** - Scroll reveal and hover effects
- 📧 **Contact Form** - With validation and notifications
- 🎯 **Active Navigation** - Highlights current section on scroll

## Sections

1. **Hero** - Introduction with animated profile placeholder
2. **About** - Personal description with animated stats counter
3. **Experience** - Timeline of work history
4. **Skills** - Categorized skill tags
5. **Projects** - Featured projects showcase
6. **Contact** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static files will be generated in the `dist` folder.

## Customization

### Update Content

Edit the component files in `src/components/sections/` to update:
- Personal information
- Work experience
- Skills
- Projects
- Contact details

### Add Images

1. **Profile Photo**: Add your photo to `public/images/profile/`
   - Recommended: 400x400px or larger, square format
   - Then update `Hero.tsx` to use your image instead of the placeholder

2. **Project Images**: Add screenshots to `public/images/projects/`
   - Recommended: 800x600px or larger
   - Then update `Projects.tsx` to display your images

See `public/images/README.md` for detailed instructions.

## Project Structure

```
my-portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main page
│   ├── components/
│   │   ├── Navbar.tsx       # Navigation component
│   │   ├── Footer.tsx       # Footer component
│   │   └── sections/        # Page sections
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Experience.tsx
│   │       ├── Skills.tsx
│   │       ├── Projects.tsx
│   │       └── Contact.tsx
├── public/                  # Static assets
│   └── images/              # Your images folder
│       ├── profile/         # Profile/avatar images
│       └── projects/        # Project screenshots
├── package.json
├── next.config.js
└── tsconfig.json
```

## License

MIT
