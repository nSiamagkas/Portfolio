# Portfolio Website

A sleek, futuristic portfolio website built with Next.js 15, React 19, and Tailwind CSS 4. Features a cyberpunk aesthetic with neon blue accents and a dark theme.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15 with App Router, React 19, TypeScript
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Cyberpunk Theme**: Neon blue accents with glassmorphism effects
- **Performance Optimized**: Image optimization, lazy loading, and smooth scrolling
- **Accessibility**: ARIA labels, keyboard navigation, and focus management
- **Error Handling**: Comprehensive error boundaries and fallbacks

## 🛠️ Technologies Used

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Custom CSS
- **Fonts**: Google Fonts (Orbitron, Inter)
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and custom CSS
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
└── components/
    ├── AboutMe.tsx          # About section component
    ├── Buttons.tsx          # Navigation buttons
    ├── ErrorBoundary.tsx    # Error handling component
    ├── Header.tsx           # Hero section header
    ├── Loading.tsx          # Loading spinner component
    ├── Projects.tsx         # Projects showcase
    └── Top.tsx              # Back to top button
```

## 🎨 Design System

### Colors

- **Primary**: `#00f5ff` (Neon Blue)
- **Background**: `#0a0f14` to `#06080b` (Dark gradient)
- **Text**: `#e0e8f0` (Light gray)
- **Secondary Text**: `#9aa4af` (Muted gray)

### Typography

- **Headings**: Orbitron (Futuristic, tech-focused)
- **Body**: Inter (Clean, readable)

### Effects

- **Neon Glow**: Text and box shadows with neon blue
- **Glassmorphism**: Semi-transparent backgrounds with backdrop blur
- **Smooth Transitions**: 300ms transitions for all interactive elements

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd my-next-app
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🔧 Customization

### Adding New Projects

Edit the `projects` array in `src/components/Projects.tsx`:

```typescript
const projects: Project[] = [
  {
    title: "Your Project",
    description: "Project description",
    url: "https://your-project.com",
    icon: "/your-icon.png",
  },
];
```

### Modifying Colors

Update the color variables in `src/app/globals.css` and component files.

### Adding New Sections

Create new components in the `src/components/` directory and import them in `src/app/page.tsx`.

## 📱 Responsive Design

The website is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for screen readers
- Keyboard navigation support
- Focus management
- High contrast design
- Screen reader friendly

## 🚀 Performance Optimizations

- Next.js Image component for optimized images
- Lazy loading for non-critical resources
- Smooth scrolling with fallbacks
- Error boundaries for graceful error handling
- Optimized fonts with proper subsets

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: nikossiamagkas6@gmail.com
- **Portfolio**: [Your Portfolio URL]

---

Built with ❤️ using Next.js, React, and Tailwind CSS
