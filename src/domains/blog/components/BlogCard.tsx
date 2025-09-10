"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Blog } from '@/types/blog';
import { cn } from '@/shared/utils/cn';

interface BlogCardProps {
  blog: Blog;
  variant?: 'default' | 'featured' | 'compact';
  className?: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  blog,
  variant = 'default',
  className,
}) => {
  const cardVariants = {
    default: 'bg-white dark:bg-blacksection shadow-solid-8 dark:shadow-none',
    featured: 'bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20',
    compact: 'bg-white dark:bg-blacksection shadow-solid-5',
  };

  const imageHeight = {
    default: 'h-48',
    featured: 'h-64',
    compact: 'h-32',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'rounded-lg overflow-hidden transition-all duration-300',
        cardVariants[variant],
        className
      )}
    >
      <Link href={`/blog/${blog.slug || blog._id}`}>
        <div className="group cursor-pointer">
          {/* Image */}
          <div className={cn('relative overflow-hidden', imageHeight[variant])}>
            <Image
              src={blog.mainImage || '/images/blog/blog-placeholder.png'}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
            {variant === 'featured' && (
              <div className="absolute top-4 left-4">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Meta Info */}
            <div className="flex items-center gap-4 mb-3 text-sm text-waterloo">
              {blog.publishedAt && (
                <time dateTime={blog.publishedAt}>
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              )}
              
              {blog.author && (
                <>
                  <span>•</span>
                  <span>{blog.author.name}</span>
                </>
              )}
            </div>

            {/* Title */}
            <h3 className={cn(
              'font-bold text-black dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors',
              variant === 'featured' ? 'text-xl' : 'text-lg',
              variant === 'compact' ? 'text-base' : ''
            )}>
              {blog.title}
            </h3>

            {/* Excerpt */}
            {variant !== 'compact' && blog.metadata && (
              <p className="text-waterloo mb-4 line-clamp-3">
                {blog.metadata}
              </p>
            )}

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {blog.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="bg-stroke dark:bg-strokedark text-black dark:text-white px-2 py-1 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
                {blog.tags.length > 3 && (
                  <span className="text-waterloo text-xs">
                    +{blog.tags.length - 3} more
                  </span>
                )}
              </div>
            )}

            {/* Read More */}
            <div className="flex items-center text-primary font-medium text-sm group-hover:text-primaryho transition-colors">
              Read More
              <svg
                className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogCard;