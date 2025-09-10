import { ApiService } from './base/api.service';
import { apiConfig } from '@/config/api.config';
import { Blog } from '@/types/blog';

export interface BlogFilters {
  category?: string;
  tags?: string[];
  author?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface BlogListResponse {
  blogs: Blog[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CreateBlogData {
  title: string;
  content: string;
  excerpt?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
  published?: boolean;
  featuredImage?: string;
}

export class BlogService extends ApiService {
  constructor() {
    super('blog');
  }

  async getBlogs(filters?: BlogFilters) {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, v));
          } else {
            queryParams.set(key, value.toString());
          }
        }
      });
    }

    const endpoint = `${apiConfig.endpoints.blog}?${queryParams.toString()}`;
    return this.get<BlogListResponse>(endpoint);
  }

  async getBlogById(id: string) {
    return this.get<Blog>(`${apiConfig.endpoints.blog}/${id}`);
  }

  async getBlogBySlug(slug: string) {
    return this.get<Blog>(`${apiConfig.endpoints.blog}/slug/${slug}`);
  }

  async createBlog(blogData: CreateBlogData) {
    return this.post<Blog>(apiConfig.endpoints.blog, blogData);
  }

  async updateBlog(id: string, blogData: Partial<CreateBlogData>) {
    return this.put<Blog>(`${apiConfig.endpoints.blog}/${id}`, blogData);
  }

  async deleteBlog(id: string) {
    return this.delete<void>(`${apiConfig.endpoints.blog}/${id}`);
  }

  async getFeaturedBlogs(limit = 3) {
    return this.get<Blog[]>(`${apiConfig.endpoints.blog}/featured?limit=${limit}`);
  }

  async getRelatedBlogs(blogId: string, limit = 3) {
    return this.get<Blog[]>(`${apiConfig.endpoints.blog}/${blogId}/related?limit=${limit}`);
  }

  async getCategories() {
    return this.get<string[]>(`${apiConfig.endpoints.blog}/categories`);
  }

  async getTags() {
    return this.get<string[]>(`${apiConfig.endpoints.blog}/tags`);
  }

  async incrementViews(blogId: string) {
    return this.post<void>(`${apiConfig.endpoints.blog}/${blogId}/views`, {});
  }

  async likeBlog(blogId: string) {
    return this.post<void>(`${apiConfig.endpoints.blog}/${blogId}/like`, {});
  }

  async unlikeBlog(blogId: string) {
    return this.delete<void>(`${apiConfig.endpoints.blog}/${blogId}/like`);
  }
}

export const blogService = new BlogService();