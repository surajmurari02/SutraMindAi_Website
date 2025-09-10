export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
  endpoints: {
    auth: string;
    blog: string;
    user: string;
    company: string;
    analytics: string;
  };
}

export const apiConfig: ApiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  timeout: 10000,
  retries: 3,
  endpoints: {
    auth: '/auth',
    blog: '/blog',
    user: '/user',
    company: '/company',
    analytics: '/analytics'
  }
};

// Microservices configuration for future implementation
export interface MicroservicesConfig {
  services: {
    auth: {
      baseUrl: string;
      version: string;
    };
    blog: {
      baseUrl: string;
      version: string;
    };
    user: {
      baseUrl: string;
      version: string;
    };
    analytics: {
      baseUrl: string;
      version: string;
    };
  };
  gateway: {
    baseUrl: string;
    version: string;
  };
}

export const microservicesConfig: MicroservicesConfig = {
  services: {
    auth: {
      baseUrl: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || 'http://localhost:3001',
      version: 'v1'
    },
    blog: {
      baseUrl: process.env.NEXT_PUBLIC_BLOG_SERVICE_URL || 'http://localhost:3002',
      version: 'v1'
    },
    user: {
      baseUrl: process.env.NEXT_PUBLIC_USER_SERVICE_URL || 'http://localhost:3003',
      version: 'v1'
    },
    analytics: {
      baseUrl: process.env.NEXT_PUBLIC_ANALYTICS_SERVICE_URL || 'http://localhost:3004',
      version: 'v1'
    }
  },
  gateway: {
    baseUrl: process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:3000',
    version: 'v1'
  }
};

// Feature flag to switch between monolith and microservices
export const useMicroservices = process.env.NEXT_PUBLIC_USE_MICROSERVICES === 'true';