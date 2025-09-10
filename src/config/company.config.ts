export interface CompanyConfig {
  branding: {
    name: string;
    tagline: string;
    logo: {
      light: string;
      dark: string;
    };
    colors: {
      primary: string;
      primaryHover: string;
      secondary: string;
      accent: string;
    };
    favicon: string;
  };
  contact: {
    email: string;
    phone?: string;
    address?: string;
    social: {
      github?: string;
      linkedin?: string;
      twitter?: string;
      facebook?: string;
    };
  };
  features: {
    blog: boolean;
    auth: boolean;
    pricing: boolean;
    testimonials: boolean;
    newsletter: boolean;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  analytics: {
    googleAnalytics?: string;
    gtm?: string;
  };
}

// Default configuration - customize this for your company
export const defaultCompanyConfig: CompanyConfig = {
  branding: {
    name: "Your Company",
    tagline: "Building the Future of SaaS",
    logo: {
      light: "/images/logo/logo-light.svg",
      dark: "/images/logo/logo-dark.svg"
    },
    colors: {
      primary: "#006bff",
      primaryHover: "#0063ec",
      secondary: "#20c5a8",
      accent: "#ffeac2"
    },
    favicon: "/favicon.ico"
  },
  contact: {
    email: "hello@yourcompany.com",
    phone: "+1 (555) 123-4567",
    social: {
      github: "https://github.com/yourcompany",
      linkedin: "https://linkedin.com/company/yourcompany",
      twitter: "https://twitter.com/yourcompany"
    }
  },
  features: {
    blog: true,
    auth: true,
    pricing: true,
    testimonials: true,
    newsletter: true
  },
  seo: {
    title: "Your Company - SaaS Solution",
    description: "Transform your business with our cutting-edge SaaS platform",
    keywords: ["saas", "software", "business", "productivity"],
    ogImage: "/images/og-image.png"
  },
  analytics: {
    // Add your tracking IDs here
    googleAnalytics: process.env.NEXT_PUBLIC_GA_ID,
    gtm: process.env.NEXT_PUBLIC_GTM_ID
  }
};

// Environment-based configuration override
export const getCompanyConfig = (): CompanyConfig => {
  // You can override config based on environment variables
  // or load from external source (API, CMS, etc.)
  return {
    ...defaultCompanyConfig,
    // Override with environment-specific config if needed
  };
};

export default getCompanyConfig();