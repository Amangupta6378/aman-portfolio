# Aman Gupta - Portfolio Website

A modern, professional portfolio website for graphic designer Aman Gupta, built with React and featuring stunning animations, dark/light mode, and a custom animated cursor.

## ✨ Features

- **Modern Design**: Clean, minimal layout with a premium color palette (soft teal, charcoal, muted gold)
- **Dark/Light Mode**: Smooth theme transitions with persistent preferences
- **Custom Animated Cursor**: Theme-adaptive glowing cursor with hover effects
- **Smooth Animations**: Framer Motion animations throughout (fade-ins, parallax, scroll reveals)
- **Responsive Design**: Optimized for all devices from mobile to desktop
- **Interactive Gallery**: Masonry grid with category filters and lightbox modal
- **Form Validation**: Contact form with comprehensive input validation
- **Performance Optimized**: Lazy loading images, optimized animations
- **Accessibility**: ARIA roles, semantic HTML, keyboard navigation support

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
aman-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BackToTop.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Gallery.jsx
│   │   ├── Home.jsx
│   │   └── Services.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Color Palette

- **Primary (Soft Teal)**: `#00A896`
- **Secondary (Charcoal)**: `#2D2D2D`
- **Accent (Muted Gold)**: `#E0C097`
- **Light Background**: `#F5F5F5`
- **Dark Background**: `#121212`

## 🔧 Customization

### Update Personal Information

1. **Contact Details**: Edit `src/pages/Contact.jsx`
2. **Social Links**: Update URLs in `src/components/Footer.jsx` and `src/pages/Contact.jsx`
3. **Portfolio Items**: Replace sample data in `src/pages/Gallery.jsx` with your actual projects
4. **About Content**: Modify your story, skills, and timeline in `src/pages/About.jsx`

### Add Your Own Images

Replace the Unsplash placeholder images in `src/pages/Gallery.jsx` with your actual project images. Store them in `public/images/` and update the image paths.

## 📱 Pages

- **Home** - Hero section with intro and call-to-action
- **About** - Bio, design philosophy, skills, tools, and timeline
- **Gallery** - Portfolio showcase with category filters
- **Services** - Design services and process overview
- **Contact** - Contact form with validation and social links

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or support, contact aman.gupta@example.com

---

Built with ❤️ by Aman Gupta
