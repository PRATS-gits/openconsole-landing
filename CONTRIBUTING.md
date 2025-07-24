# Contributing to OpenConsole

Thank you for your interest in contributing to OpenConsole! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 8.0.0 or higher
- **Git** for version control
- **VS Code** (recommended) with Astro extension

### Development Setup

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/openconsole-astro-site.git
   cd openconsole-astro-site
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📝 Development Guidelines

### Code Style

- **TypeScript**: Use TypeScript for all new code
- **Formatting**: Follow Prettier configuration
- **Linting**: Ensure ESLint passes without errors
- **Components**: Use functional components with TypeScript interfaces

### Component Guidelines

#### Astro Components
- Use `.astro` files for static content and layouts
- Follow the existing component structure in `src/components/`
- Use TypeScript interfaces for props

#### React Components
- Use `.tsx` files for interactive components
- Place in `src/components/ui/` if they're reusable UI components
- Use `client:*` directives appropriately for hydration

#### Styling
- Use Tailwind CSS utility classes
- Follow the existing design system (slate-900 backgrounds, blue-purple accents)
- Use CSS variables for theming when needed
- Ensure responsive design for all screen sizes

### File Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components (React)
│   └── *.astro               # Page-specific Astro components
├── layouts/
│   └── Layout.astro          # Base layouts
├── lib/
│   └── utils.ts              # Utility functions
├── pages/
│   └── *.astro               # Pages (file-based routing)
└── styles/
    └── global.css            # Global styles and CSS variables
```

### Commit Guidelines

Follow conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat(navigation): add mobile responsive menu"
git commit -m "fix(styles): correct dark theme color variables"
git commit -m "docs(readme): update installation instructions"
```

## 🧪 Testing

### Manual Testing
- Test on different screen sizes (mobile, tablet, desktop)
- Verify dark theme consistency
- Check accessibility with screen readers
- Ensure fast loading times

### Before Submitting
1. **Build successfully**: `npm run build`
2. **No TypeScript errors**: Check your IDE
3. **Responsive design**: Test on mobile and desktop
4. **Accessibility**: Ensure proper contrast and navigation

## 📋 Pull Request Process

### Before Opening a PR

1. **Update your branch** with the latest main:
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Test your changes**:
   ```bash
   npm run build
   npm run preview
   ```

3. **Commit your changes** following the commit guidelines

### Opening a Pull Request

1. **Push your branch** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open a Pull Request** on GitHub with:
   - Clear title describing the change
   - Detailed description of what was changed and why
   - Screenshots for UI changes
   - Reference any related issues

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
- [ ] Tested on mobile
- [ ] Tested on desktop
- [ ] Build passes
- [ ] No TypeScript errors

## Screenshots
(If applicable)

## Related Issues
Fixes #(issue number)
```

## 🎨 Design Guidelines

### Color Scheme
- **Background**: `slate-900` (`#0f172a`)
- **Primary**: `blue-800` (`#1e40af`)
- **Accent**: `purple-900` (`#581c87`)
- **Text**: `slate-50` (`#f8fafc`)
- **Borders**: `slate-600` (`#475569`)

### Typography
- **Font Family**: Inter (system fallback)
- **Headings**: Bold weights with appropriate sizing
- **Body**: Regular weight with good contrast
- **Code**: Monospace font family

### Component Patterns
- **Cards**: Use subtle borders and shadows
- **Buttons**: Clear states (default, hover, active, disabled)
- **Forms**: Proper validation and error states
- **Navigation**: Smooth transitions and hover effects

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment**:
   - OS and version
   - Browser and version
   - Node.js version

2. **Steps to reproduce**:
   - Clear, numbered steps
   - Expected vs actual behavior
   - Screenshots if applicable

3. **Additional context**:
   - Console errors
   - Network issues
   - Related issues

## 💡 Feature Requests

Before requesting a feature:

1. **Check existing issues** to avoid duplicates
2. **Provide context** on why the feature is needed
3. **Include mockups** or examples if applicable
4. **Consider implementation** complexity

## 📚 Resources

### Documentation
- [Astro Documentation](https://docs.astro.build)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)

### Tools
- [TypeScript Handbook](https://typescriptlang.org/docs)
- [VS Code Astro Extension](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode)

## 🤝 Community

- **GitHub Discussions**: For questions and ideas
- **Issues**: For bugs and feature requests
- **Email**: For private communication

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to OpenConsole! 🚀
