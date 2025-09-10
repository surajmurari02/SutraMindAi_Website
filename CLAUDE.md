# CLAUDE.md - Solid Next.js Development Reference

## Project Overview

**Solid Next.js** is a robust SaaS template built with modern web technologies and enterprise-grade architecture:
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict mode disabled
- **Architecture**: Component-Based with Domain-Driven Design
- **Styling**: Tailwind CSS v4 with custom design system
- **State**: React 18 with next-themes for dark mode
- **Animations**: Framer Motion v12.0.6
- **UI Components**: Shared component library with design system
- **Services**: Abstracted service layer ready for microservices transition

## Installation & Development

### Setup Commands
```bash
# Install dependencies (React 19 compatibility)
npm install --legacy-peer-deps

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

### Key Dependencies
- **Next.js 14.2.32**: Core framework
- **React 18.2.0**: React library
- **TypeScript 5.2.2**: Type safety
- **Tailwind CSS 4.1.3**: Styling framework
- **Framer Motion 12.0.6**: Animations
- **next-themes 0.2.1**: Dark mode support
- **react-hot-toast 2.4.1**: Toast notifications
- **Swiper 9.3.2**: Carousel/slider components

## Project Structure

```
solid-nextjs/
├── app/                          # Next.js App Router
│   ├── (site)/                   # Route group for main site
│   │   ├── auth/                 # Authentication pages
│   │   ├── blog/                 # Blog pages
│   │   ├── docs/                 # Documentation
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Homepage
│   ├── context/                  # React contexts
│   ├── globals.css               # Global styles
│   └── favicon.ico
├── src/                          # Source code (New Architecture)
│   ├── domains/                  # Domain-Driven Design
│   │   ├── auth/                 # Authentication domain
│   │   │   ├── components/       # Auth-specific components
│   │   │   ├── services/         # Auth business logic
│   │   │   ├── types/            # Auth type definitions
│   │   │   └── hooks/            # Auth custom hooks
│   │   ├── blog/                 # Blog domain
│   │   │   ├── components/       # Blog-specific components
│   │   │   ├── services/         # Blog business logic
│   │   │   └── types/            # Blog type definitions
│   │   ├── marketing/            # Marketing domain
│   │   ├── user/                 # User management domain
│   │   └── company/              # Company-specific domain
│   ├── shared/                   # Shared resources
│   │   ├── components/           # Reusable components
│   │   ├── ui/                   # Design system components
│   │   │   ├── Button/           # Button component
│   │   │   ├── Input/            # Input component
│   │   │   └── index.ts          # UI exports
│   │   ├── layouts/              # Layout components
│   │   ├── hooks/                # Shared custom hooks
│   │   └── utils/                # Utility functions
│   ├── services/                 # Service layer
│   │   ├── base/                 # Base service classes
│   │   │   └── api.service.ts    # API abstraction
│   │   ├── auth.service.ts       # Authentication service
│   │   └── blog.service.ts       # Blog service
│   ├── config/                   # Configuration
│   │   ├── company.config.ts     # Company customization
│   │   └── api.config.ts         # API configuration
│   ├── types/                    # Global type definitions
│   ├── hooks/                    # Global custom hooks
│   ├── utils/                    # Utility functions
│   └── constants/                # Application constants
├── components/                   # Legacy components (to be migrated)
├── types/                        # Legacy types (to be migrated)
├── public/                       # Static assets
└── markdown/                     # MDX content
```

## Architecture Patterns

### Component Organization
Each feature follows a consistent structure:
```
ComponentName/
├── index.tsx          # Main component export
├── ComponentItem.tsx  # Individual item component (if applicable)
├── componentData.tsx  # Static data and content
└── types.ts          # Component-specific types (if needed)
```

### TypeScript Patterns
```typescript
// Interface definitions in /types directory
export type Menu = {
  id: number;
  title: string;
  path?: string;
  newTab: boolean;
  submenu?: Menu[];
};

// Component props typing
interface ComponentProps {
  title: string;
  description: string;
  className?: string;
}

// Data structure for content
const componentData: ComponentType[] = [
  {
    id: 1,
    title: "Example",
    description: "Description text"
  }
];
```

### Component Structure
```typescript
"use client"; // For client-side components

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const ComponentName = () => {
  const [state, setState] = useState(false);

  return (
    <section className="py-20 lg:py-25">
      <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
        {/* Component content */}
      </div>
    </section>
  );
};

export default ComponentName;
```

## Styling System

### Tailwind CSS v4 Configuration
Located in `app/globals.css`:

```css
@import 'tailwindcss';

@custom-variant dark (&:is(.dark *));

@theme {
  /* Color System */
  --color-primary: #006bff;
  --color-primaryho: #0063ec;
  --color-black: #181c31;
  --color-white: #ffffff;
  --color-stroke: #eeeeee;
  --color-strokedark: #2d2f40;
  
  /* Typography Scale */
  --text-hero: 44px, 58px;
  --text-sectiontitle: 14px, 22px;
  --text-regular: 16px, 26px;
  
  /* Container Sizes */
  --container-c-1390: 86.875rem;
  --container-c-1280: 80rem;
  
  /* Shadows */
  --shadow-solid-l: 0px 10px 120px 0px rgba(45, 74, 170, 0.1);
}
```

### Custom Utilities
```css
@utility dropdown {
  @apply -left-7.5 mt-2 hidden min-w-max flex-col gap-4 rounded-md border border-stroke bg-white px-8 py-5 shadow-solid-13;
}

@utility no-scrollbar {
  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
```

### Color Palette
- **Primary**: `#006bff` (blue)
- **Primary Hover**: `#0063ec`
- **Black**: `#181c31`
- **White**: `#ffffff`
- **Stroke**: `#eeeeee` (light border)
- **Stroke Dark**: `#2d2f40` (dark border)
- **Waterloo**: `#757693` (text gray)

### Typography Scale
- **Hero**: 44px/58px line height
- **Section Title**: 14px/22px
- **Regular**: 16px/26px
- **Meta Title**: 12px/20px

## Dark Mode Implementation

Using `next-themes` with custom variant:

```typescript
// In layout.tsx
import { ThemeProvider } from "next-themes";

<ThemeProvider
  enableSystem={false}
  attribute="class"
  defaultTheme="light"
>
  {children}
</ThemeProvider>

// Theme toggle component
"use client";
import { useTheme } from "next-themes";

const ThemeToggler = () => {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {/* Toggle button content */}
    </button>
  );
};
```

## Component Development Guidelines

### 1. File Naming
- Components: `PascalCase` (e.g., `BlogItem.tsx`)
- Data files: `camelCase` + `Data` suffix (e.g., `blogData.tsx`)
- Types: `camelCase` (e.g., `blog.ts`)

### 2. Component Structure
```typescript
"use client"; // Add only if client-side functionality needed

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Import types
import { ComponentType } from "@/types/component";

// Import data
import componentData from "./componentData";

const ComponentName = () => {
  // State management
  const [state, setState] = useState(initialValue);

  // Event handlers
  const handleEvent = () => {
    // Handler logic
  };

  return (
    <section className="py-20 lg:py-25">
      <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
        {/* Component JSX */}
      </div>
    </section>
  );
};

export default ComponentName;
```

### 3. Image Optimization
Always use Next.js Image component:
```typescript
import Image from "next/image";

<Image
  src="/images/folder/image.png"
  alt="Descriptive alt text"
  width={500}
  height={300}
  className="responsive-classes"
/>
```

### 4. Navigation Links
Use Next.js Link for internal navigation:
```typescript
import Link from "next/link";

<Link
  href="/path"
  className="hover:text-primary"
>
  Link Text
</Link>
```

### 5. Responsive Design
Follow mobile-first approach:
```css
/* Mobile first */
className="py-4 md:py-6 lg:py-8 xl:py-10"

/* Container max-widths */
className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0"
```

## State Management

### Local State
Use React hooks for component-level state:
```typescript
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({ email: "", name: "" });
```

### Theme State
Managed by `next-themes`:
```typescript
import { useTheme } from "next-themes";

const { theme, setTheme } = useTheme();
```

### Toast Notifications
Using `react-hot-toast`:
```typescript
import toast from "react-hot-toast";

// Success toast
toast.success("Operation completed successfully!");

// Error toast  
toast.error("Something went wrong!");

// Custom toast
toast("Custom message", {
  icon: "🔥",
  style: {
    borderRadius: "10px",
    background: "#333",
    color: "#fff",
  },
});
```

## Data Patterns

### Static Data Structure
```typescript
// In componentData.tsx
import { ComponentType } from "@/types/component";

const componentData: ComponentType[] = [
  {
    id: 1,
    title: "Item Title",
    description: "Item description",
    icon: "/images/icon/icon-01.svg",
    // Additional properties
  },
  // More items...
];

export default componentData;
```

### Type Definitions
```typescript
// In types/component.ts
export type ComponentType = {
  id: number;
  title: string;
  description: string;
  icon?: string;
  image?: string;
  path?: string;
  newTab?: boolean;
};
```

## Animation Patterns

Using Framer Motion for animations:
```typescript
import { motion } from "framer-motion";

// Fade in animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Stagger children animation
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }}
>
  {items.map((item, index) => (
    <motion.div
      key={index}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

## Form Handling

### Basic Form Pattern
```typescript
const [formData, setFormData] = useState({
  email: "",
  name: "",
  message: ""
});

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  // Form validation
  if (!formData.email || !formData.name) {
    toast.error("Please fill in all required fields");
    return;
  }
  
  // Form submission logic
  try {
    // API call or form processing
    toast.success("Form submitted successfully!");
    setFormData({ email: "", name: "", message: "" });
  } catch (error) {
    toast.error("Something went wrong. Please try again.");
  }
};

return (
  <form onSubmit={handleSubmit} className="space-y-4">
    <input
      type="email"
      value={formData.email}
      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      placeholder="Your email"
      className="w-full rounded-md border border-stroke px-4 py-3 focus:border-primary focus:outline-none dark:border-strokedark dark:bg-black"
      required
    />
    <button
      type="submit"
      className="rounded-md bg-primary px-6 py-3 text-white hover:bg-primaryho transition-colors"
    >
      Submit
    </button>
  </form>
);
```

## Performance Best Practices

### 1. Image Optimization
- Use Next.js Image component
- Provide appropriate width/height
- Use responsive images for different screen sizes

### 2. Code Splitting
- Use dynamic imports for heavy components
- Implement lazy loading where appropriate

### 3. Bundle Optimization
- Keep dependencies minimal
- Use tree-shaking friendly imports

## Testing and Quality

### ESLint Configuration
- Uses `eslint-config-next` for Next.js specific rules
- TypeScript integration with `@typescript-eslint`

### Prettier Configuration
- Tailwind CSS class sorting with `prettier-plugin-tailwindcss`
- Consistent code formatting

## Deployment

### Build Process
```bash
npm run build
```

### Environment Setup
- Supports deployment to Vercel, Netlify
- Configured for static export compatibility
- Image optimization settings in `next.config.js`

## Common Patterns

### Section Layout
```typescript
const SectionComponent = () => {
  return (
    <section className="py-20 lg:py-25 xl:py-30">
      <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
        <div className="text-center">
          <SectionHeader
            headerInfo={{
              title: "Section Title",
              subtitle: "Section Subtitle",
              description: "Section description text"
            }}
          />
        </div>
        
        <div className="mt-15 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Grid content */}
        </div>
      </div>
    </section>
  );
};
```

### Navigation Menu
Located in `components/Header/menuData.tsx`:
```typescript
import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "Features",
    path: "/#features",
    newTab: false,
  },
  {
    id: 3,
    title: "Pages",
    submenu: [
      {
        id: 31,
        title: "Blog Grid",
        path: "/blog",
        newTab: false,
      },
      // More submenu items...
    ],
  },
];
```

## Component-Based Architecture

### Domain-Driven Design Principles

The project follows Domain-Driven Design (DDD) principles with clear domain boundaries:

```typescript
// Domain structure
src/domains/
├── auth/          # User authentication and authorization
├── blog/          # Content management and blogging
├── marketing/     # Landing pages, SEO, analytics
├── user/          # User profile and preferences
└── company/       # Company-specific customizations
```

### Service Layer Architecture

All data access goes through service classes that abstract API calls:

```typescript
// Service usage example
import { blogService } from '@/services/blog.service';

const BlogComponent = () => {
  const [blogs, setBlogs] = useState([]);
  
  useEffect(() => {
    const fetchBlogs = async () => {
      const response = await blogService.getBlogs({
        page: 1,
        limit: 10
      });
      
      if (response.success) {
        setBlogs(response.data.blogs);
      }
    };
    
    fetchBlogs();
  }, []);
};
```

### Microservices Readiness

The architecture is designed for easy transition to microservices:

```typescript
// Configuration-driven service selection
const useMicroservices = process.env.NEXT_PUBLIC_USE_MICROSERVICES === 'true';

// Service automatically routes to correct endpoint
const authService = new AuthService(); // Auto-detects mono vs micro
```

### Company Customization System

Easily customize the application for your company:

```typescript
// Company configuration
export const companyConfig = {
  branding: {
    name: "Your Company",
    tagline: "Your Custom Tagline",
    colors: {
      primary: "#006bff",
      secondary: "#20c5a8"
    }
  },
  features: {
    blog: true,
    auth: true,
    pricing: false
  }
};
```

### Shared Component Library

Reusable UI components with consistent design:

```typescript
import { Button, Input } from '@/shared/ui';

<Button 
  variant="primary" 
  size="lg" 
  loading={isSubmitting}
>
  Submit
</Button>

<Input
  label="Email"
  type="email"
  error={emailError}
  leftIcon={<EmailIcon />}
/>
```

## Migration Guide

### From Legacy to New Architecture

1. **Move components to domains**:
   ```bash
   # Move auth components
   mv components/Auth/* src/domains/auth/components/
   
   # Move blog components
   mv components/Blog/* src/domains/blog/components/
   ```

2. **Replace direct data imports with services**:
   ```typescript
   // Old approach
   import blogData from './blogData';
   
   // New approach
   import { blogService } from '@/services/blog.service';
   const blogs = await blogService.getBlogs();
   ```

3. **Use shared UI components**:
   ```typescript
   // Replace custom buttons
   import { Button } from '@/shared/ui';
   ```

### Microservices Transition

1. **Enable microservices mode**:
   ```env
   NEXT_PUBLIC_USE_MICROSERVICES=true
   NEXT_PUBLIC_AUTH_SERVICE_URL=http://auth-service:3001
   NEXT_PUBLIC_BLOG_SERVICE_URL=http://blog-service:3002
   ```

2. **Services automatically adapt**:
   - No code changes required
   - Service layer handles routing
   - Graceful fallback to monolith

## Development Workflow

### Adding New Features

1. **Create domain structure**:
   ```bash
   mkdir -p src/domains/newfeature/{components,services,types,hooks}
   ```

2. **Implement service**:
   ```typescript
   // src/services/newfeature.service.ts
   export class NewFeatureService extends ApiService {
     constructor() {
       super('newfeature');
     }
   }
   ```

3. **Create domain components**:
   ```typescript
   // src/domains/newfeature/components/FeatureCard.tsx
   export const FeatureCard = () => {
     // Component implementation
   };
   ```

### Company Customization

1. **Update company config**:
   ```typescript
   // src/config/company.config.ts
   export const companyConfig = {
     branding: {
       name: "YourCo",
       colors: { primary: "#ff6b35" }
     }
   };
   ```

2. **Use configuration in components**:
   ```typescript
   import { useCompanyConfig } from '@/shared/hooks/useCompanyConfig';
   
   const { config } = useCompanyConfig();
   ```

This reference document should be updated as the project evolves and new patterns emerge.