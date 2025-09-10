import { apiConfig, microservicesConfig, useMicroservices } from '@/config/api.config';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

export class ApiService {
  private baseUrl: string;
  private timeout: number;
  private retries: number;

  constructor(serviceName?: keyof typeof microservicesConfig.services) {
    if (useMicroservices && serviceName) {
      this.baseUrl = microservicesConfig.services[serviceName].baseUrl;
    } else {
      this.baseUrl = apiConfig.baseUrl;
    }
    
    this.timeout = apiConfig.timeout;
    this.retries = apiConfig.retries;
  }

  private async fetchWithRetry(
    url: string,
    options: RequestInit = {},
    retryCount = 0
  ): Promise<Response> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return response;
    } catch (error) {
      if (retryCount < this.retries) {
        console.warn(`Request failed, retrying... (${retryCount + 1}/${this.retries})`);
        return this.fetchWithRetry(url, options, retryCount + 1);
      }
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithRetry(`${this.baseUrl}${endpoint}`);
      const data = await response.json();
      return { data, success: true };
    } catch (error) {
      return this.handleError(error);
    }
  }

  async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithRetry(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      const data = await response.json();
      return { data, success: true };
    } catch (error) {
      return this.handleError(error);
    }
  }

  async put<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithRetry(`${this.baseUrl}${endpoint}`, {
        method: 'PUT',
        body: JSON.stringify(body),
      });
      const data = await response.json();
      return { data, success: true };
    } catch (error) {
      return this.handleError(error);
    }
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithRetry(`${this.baseUrl}${endpoint}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      return { data, success: true };
    } catch (error) {
      return this.handleError(error);
    }
  }

  private handleError<T>(error: any): ApiResponse<T> {
    console.error('API Error:', error);
    return {
      data: null as T,
      success: false,
      message: error.message || 'An unexpected error occurred',
      errors: [error.message || 'Unknown error'],
    };
  }

  // Health check for microservices
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.fetchWithRetry(`${this.baseUrl}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

export default ApiService;