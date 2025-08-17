'use client'

import Link from 'next/link'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'

// Blog posts data (keep this synchronized with the main blog page)
const blogPosts = [
  {
    id: 1,
    title: "Building Robust Test Automation with Python and Pytest",
    slug: "python-pytest-automation-framework",
    date: "2025-01-15"
  },
  {
    id: 2,
    title: "Comprehensive API Testing Strategies and Best Practices", 
    slug: "comprehensive-api-testing-guide",
    date: "2025-01-10"
  },
  {
    id: 3,
    title: "Manual Testing Fundamentals: Creating Effective Test Cases",
    slug: "manual-testing-fundamentals",
    date: "2025-01-05"
  },
  {
    id: 4,
    title: "Modern React Development with Next.js: Complete Guide",
    slug: "react-nextjs-development-guide",
    date: "2024-12-28"
  },
  {
    id: 5,
    title: "Quality Assurance in Agile Development: Testing Strategies",
    slug: "agile-qa-testing-strategies",
    date: "2024-12-20"
  },
  {
    id: 6,
    title: "Test Automation ROI: Building Business Cases for QA Investment",
    slug: "test-automation-roi-business-case",
    date: "2024-12-15"
  },
  {
    id: 7,
    title: "Advanced API Testing Best Practices for Modern Applications",
    slug: "api-testing-best-practices",
    date: "2024-12-10"
  },
  {
    id: 8,
    title: "Python and Pytest: Advanced Test Automation Techniques",
    slug: "python-pytest-automation",
    date: "2024-12-05"
  },
  {
    id: 9,
    title: "React and Next.js: Advanced Development Patterns and Best Practices",
    slug: "react-nextjs-patterns",
    date: "2024-11-28"
  }
]

interface BlogNavigationProps {
  currentSlug: string
}

export default function BlogNavigation({ currentSlug }: BlogNavigationProps) {
  // Find current post index
  const currentIndex = blogPosts.findIndex(post => post.slug === currentSlug)
  
  // Get previous and next posts
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  if (!prevPost && !nextPost) {
    return null // No navigation needed if this is the only post
  }

  return (
    <div className="mt-12 pt-8 border-t" style={{borderColor: '#B7C9E2'}}>
      <div className="flex flex-row items-center justify-center gap-4 w-full max-w-lg mx-auto mt-2">
        {/* Previous Post */}
        <div className="flex-1 flex items-center justify-end">
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              aria-label="Previous Article"
              className="group transition-colors p-2 md:p-0"
            >
              <ChevronsLeft size={32} className="group-hover:text-[#2563eb] transition-colors text-[#104F8F] md:size-[40px]" />
            </Link>
          ) : (
            <span className="opacity-30 cursor-not-allowed p-2 md:p-0"><ChevronsLeft size={32} className="text-[#B7C9E2] md:size-[40px]" /></span>
          )}
        </div>

        {/* Centered View All Articles Button */}
        <div className="flex-shrink-0">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-base"
            style={{backgroundColor: '#104F8F', color: 'white'}}>
            View All Articles
          </Link>
        </div>

        {/* Next Post */}
        <div className="flex-1 flex items-center justify-start">
          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              aria-label="Next Article"
              className="group transition-colors p-2 md:p-0"
            >
              <ChevronsRight size={32} className="group-hover:text-[#2563eb] transition-colors text-[#104F8F] md:size-[40px]" />
            </Link>
          ) : (
            <span className="opacity-30 cursor-not-allowed p-2 md:p-0"><ChevronsRight size={32} className="text-[#B7C9E2] md:size-[40px]" /></span>
          )}
        </div>
      </div>
    </div>
  )
}
