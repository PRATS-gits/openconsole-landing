# OpenConsole - Unified Cloud Console

<div align="center">
  
![OpenConsole Logo](./public/icons/OpenConsole.svg)

**Seamlessly integrate and manage your cloud infrastructure across AWS, GCP, and Azure**

[![Built with Astro](https://img.shields.io/badge/Astro-5.12.3-61DAFB?logo=astro)](https://astro.build)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

[🚀 Live Demo](https://prats-gits.github.io/openconsole-astro-site/) • [📖 Documentation](#documentation) • [🐛 Report Bug](https://github.com/PRATS-gits/openconsole-astro-site/issues) • [💡 Request Feature](https://github.com/PRATS-gits/openconsole-astro-site/issues)

</div>

---

## 🌟 About OpenConsole

OpenConsole is a revolutionary cloud management platform that unifies your AWS, Google Cloud Platform (GCP), and Microsoft Azure infrastructure into a single, beautiful interface. Deploy faster, scale smarter, and monitor everything with unprecedented ease.

### ✨ Key Features

- 🎯 **Unified Dashboard** - Manage all your cloud providers from one place
- ⚡ **Lightning Fast** - Built with Astro for optimal performance
- 🎨 **Beautiful UI** - Professional dark theme with blue-purple gradients
- 📱 **Responsive Design** - Perfect experience on all devices
- 🔒 **Secure by Design** - Enterprise-grade security and compliance
- 🚀 **Developer Friendly** - Modern tech stack with TypeScript

## 🛠️ Tech Stack

This project is built with modern web technologies for optimal performance and developer experience:

### Core Framework
- **[Astro 5.12.3](https://astro.build)** - Static site generator with React islands
- **[React 19.1.0](https://react.dev)** - UI library for interactive components
- **[TypeScript](https://typescriptlang.org)** - Type-safe development

### Styling & UI
- **[Tailwind CSS 4.1.11](https://tailwindcss.com)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com)** - Professional component library
- **[Lucide React](https://lucide.dev)** - Beautiful icon system

### Development & Build
- **[Vite](https://vitejs.dev)** - Fast build tool and dev server
- **[SWC](https://swc.rs)** - Fast TypeScript/React compiler

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 8.0.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PRATS-gits/openconsole-astro-site.git
   cd openconsole-astro-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:4321
   ```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run deploy` | Deploy to GitHub Pages (triggers CI/CD) |
| `npm run astro` | Run Astro CLI commands |

## 📁 Project Structure

```
openconsole-astro-site/
├── .astro/                    # Generated types and cache
├── .github/                   # GitHub workflows and templates
├── .vscode/                   # VS Code configuration
├── public/                    # Static assets
│   ├── icons/                 # Cloud provider icons
│   │   ├── OpenConsole.svg    # OpenConsole logo
│   │   ├── aws-svgrepo-com.svg
│   │   ├── azure-svgrepo-com.svg
│   │   └── gcp-svgrepo-com.svg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── ui/                # shadcn/ui components
│   ├── layouts/
│   │   └── Layout.astro       # Base HTML layout
│   ├── lib/
│   │   └── utils.ts           # Utility functions
│   ├── pages/
│   │   └── index.astro        # Homepage
│   └── styles/
│       └── global.css         # Global styles and CSS variables
├── astro.config.mjs           # Astro configuration
├── components.json            # shadcn/ui configuration
├── tailwind.config.mjs        # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

## 🎨 Design System

OpenConsole features a professional dark theme with carefully crafted design tokens:

- **Primary Colors**: Deep blue-purple gradients (`slate-900`, `blue-800`, `purple-900`)
- **Typography**: Inter font family with responsive scaling
- **Components**: shadcn/ui components with custom theming
- **Animations**: Smooth micro-interactions and hover effects

## 🚀 Deployment

### Automated CI/CD Pipeline

This project includes a complete CI/CD pipeline using GitHub Actions:

- **Automated Builds**: Every push to the `deploy` branch triggers an automated build
- **GitHub Pages Deployment**: Successful builds are automatically deployed to GitHub Pages
- **Live Site**: [https://prats-gits.github.io/openconsole-astro-site/](https://prats-gits.github.io/openconsole-astro-site/)

### Manual Deployment

```bash
# Build for production
npm run build

# Deploy to GitHub Pages (triggers CI/CD)
npm run deploy
```

### Building for Production

```bash
npm run build
```

The built site will be in `./dist/` directory, ready for deployment to any static hosting service.

### Deployment Options

- **GitHub Pages** ✅ - Currently deployed with automated CI/CD
- **Vercel** - Recommended for best performance
- **Netlify** - Easy setup with Git integration
- **Cloudflare Pages** - Global CDN with edge computing

## 🧪 Development

### Development Guidelines

1. **Code Style**: Follow TypeScript and React best practices
2. **Components**: Use Astro components for static content, React for interactivity
3. **Styling**: Utility-first approach with Tailwind CSS
4. **Testing**: Ensure components work across different screen sizes

### Adding New Components

1. **UI Components**: Add to `src/components/ui/` using shadcn/ui
2. **Astro Components**: Add to `src/components/` for static content
3. **React Islands**: Use `client:*` directives for interactivity

## 📖 Documentation

- **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** - Comprehensive project analysis
- **[REACT_VITE_COMPARISON.md](./REACT_VITE_COMPARISON.md)** - Migration documentation
- **[Astro Documentation](https://docs.astro.build)** - Framework documentation
- **[shadcn/ui Documentation](https://ui.shadcn.com)** - Component library docs

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Environment

- **VS Code** with Astro extension recommended
- **Node.js** 18+ required
- **TypeScript** knowledge helpful

## 📄 License

This project is private and proprietary. All rights reserved.

## 🙋‍♂️ Support

- **Issues**: [GitHub Issues](https://github.com/PRATS-gits/openconsole-astro-site/issues)
- **Discussions**: [GitHub Discussions](https://github.com/PRATS-gits/openconsole-astro-site/discussions)
- **Email**: [Contact us](mailto:support@openconsole.dev)

## 🎯 Roadmap

- [x] **Phase 1**: Foundation Setup (Astro + React + Tailwind)
- [x] **Phase 2**: Component Migration (shadcn/ui integration)
- [x] **Phase 3**: Feature Implementation (Interactive components)
- [x] **Phase 4**: Optimization (SEO, Performance, Dark theme)
- [x] **Phase 5**: CI/CD & Deployment (GitHub Actions, Live site)
- [ ] **Phase 6**: Authentication & Dashboard
- [ ] **Phase 7**: Cloud Provider Integrations
- [ ] **Phase 8**: Advanced Features & Analytics

---

<div align="center">

**Built with ❤️ using [Astro](https://astro.build) and modern web technologies**

[⭐ Star this project](https://github.com/PRATS-gits/openconsole-astro-site) if you find it useful!

</div>
