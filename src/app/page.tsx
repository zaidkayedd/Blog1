'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Menu,
  Search,
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Heart,
  Bookmark,
  Moon,
  Sun,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ExternalLink
} from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  category: string
  tags: string[]
  image: string
  featured?: boolean
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Web Development: Trends to Watch in 2025',
    excerpt: 'Explore the cutting-edge technologies and methodologies that are shaping the future of web development, from AI-powered tools to edge computing.',
    content: `# The Future of Web Development: Trends to Watch in 2025

As we step into 2025, the web development landscape continues to evolve at an unprecedented pace. New technologies emerge, old ones mature, and developers must constantly adapt to stay ahead of the curve.

## AI-Powered Development Tools

Artificial intelligence has moved from a novelty to an essential tool in every developer's arsenal. From code generation to automated testing, AI is revolutionizing how we build web applications.

### Code Generation

Tools like GitHub Copilot and similar AI assistants have become indispensable. They don't just write code—they understand context, suggest improvements, and help developers learn new patterns.

### Automated Testing

AI-driven testing frameworks can now automatically generate test cases, predict potential bugs, and even fix issues before they reach production.

## Edge Computing and Serverless Architecture

The shift towards edge computing is transforming how we think about server architecture. Serverless functions deployed at the edge reduce latency and improve global performance.

### Benefits of Edge Computing

- **Reduced Latency**: Processing happens closer to the user
- **Better Performance**: Faster load times and smoother interactions
- **Cost Efficiency**: Pay only for what you use
- **Global Reach**: Serve users worldwide with minimal delay

## WebAssembly Goes Mainstream

WebAssembly (Wasm) has matured into a powerful technology for running high-performance code in the browser. Applications that were once impossible on the web—like video editing, 3D modeling, and complex simulations—are now becoming commonplace.

### Use Cases

- **Media Processing**: Video and audio editing in the browser
- **Gaming**: High-performance games without downloads
- **Scientific Computing**: Running complex calculations client-side
- **Desktop Applications**: Bringing desktop apps to the web

## The Rise of Component Libraries

Component libraries have evolved from simple UI kits to comprehensive design systems. They provide not just components, but also:

- Design tokens and theming
- Accessibility standards
- Animation and motion systems
- Documentation and best practices

## Conclusion

The future of web development is exciting and full of possibilities. By staying informed about these trends and continuously learning, developers can build amazing experiences that push the boundaries of what's possible on the web.

Remember: The best technology is the one that solves your problem effectively. Don't chase trends blindly—choose the tools that make sense for your project and team.`,
    author: 'Sarah Chen',
    date: '2024-12-15',
    readTime: '8 min read',
    category: 'Technology',
    tags: ['Web Development', 'AI', 'Future', 'Trends'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
    featured: true
  },
  {
    id: '2',
    title: 'Mastering React Server Components: A Complete Guide',
    excerpt: 'Learn how to leverage React Server Components to build faster, more efficient applications with improved performance and reduced bundle sizes.',
    content: `# Mastering React Server Components: A Complete Guide

React Server Components (RSC) represent a paradigm shift in how we think about React applications. They allow us to move data fetching and rendering to the server, significantly reducing the amount of JavaScript sent to the client.

## What Are Server Components?

Server Components are a new type of React component that renders exclusively on the server. They can directly access backend resources and don't send any JavaScript to the browser.

### Key Characteristics

- **No Client-Side Bundle**: Zero JavaScript shipped to the browser
- **Direct Backend Access**: Can query databases and APIs directly
- **Automatic Code Splitting**: No need for manual code splitting
- **Streaming**: Progressive rendering with React Suspense

## When to Use Server Components

Server Components are ideal for:

- Data-heavy pages
- Content that doesn't need interactivity
- Components that fetch from databases or APIs
- Pages with SEO requirements

## Getting Started

\`\`\`tsx
// This is a Server Component (default in Next.js 13+)
async function BlogPost({ id }: { id: string }) {
  const post = await db.post.findUnique({ where: { id } })

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}
\`\`\`

## Best Practices

1. **Use Server Components by Default**: Only opt into Client Components when needed
2. **Minimize Client Components**: Keep the client bundle as small as possible
3. **Leverage Server Actions**: For mutations and form handling
4. **Combine with Suspense**: For loading states and streaming

## Conclusion

React Server Components offer a powerful way to build faster, more efficient applications. By understanding when and how to use them, you can significantly improve your app's performance.`,
    author: 'Marcus Johnson',
    date: '2024-12-10',
    readTime: '6 min read',
    category: 'React',
    tags: ['React', 'Server Components', 'Performance', 'Next.js'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop'
  },
  {
    id: '3',
    title: 'Building Accessible Web Applications: A Practical Guide',
    excerpt: 'Accessibility is not optional - it is essential. Learn practical strategies for building web applications that everyone can use.',
    content: `# Building Accessible Web Applications: A Practical Guide

Accessibility is about ensuring that everyone, regardless of ability, can use your web application. It's not just a nice-to-have - it's essential for creating inclusive experiences.

## Why Accessibility Matters

- **Legal Compliance**: Many countries have accessibility laws
- **Broader Audience**: Reach 15% of the world's population with disabilities
- **Better UX**: Accessible sites are generally better for everyone
- **SEO Benefits**: Search engines favor accessible sites

## Core Principles

### Perceivable

Users must be able to perceive the information being presented.

- Provide text alternatives for non-text content
- Create content that can be presented in different ways
- Make it easier to see and hear content

### Operable

Users must be able to operate the interface.

- All functionality available from a keyboard
- Users have enough time to read and use content
- Don't design content that causes seizures

### Understandable

Users must be able to understand the information and the interface.

- Make text readable and understandable
- Make content appear and operate in predictable ways
- Help users avoid and correct mistakes

### Robust

Content must be robust enough to be interpreted by a wide variety of user agents.

- Maximize compatibility with current and future user agents

## Practical Tips

1. **Use Semantic HTML**: It's accessible by default
2. **Provide Alt Text**: Describe images meaningfully
3. **Ensure Color Contrast**: Minimum 4.5:1 for normal text
4. **Keyboard Navigation**: All interactions must work without a mouse
5. **ARIA Labels**: When semantic HTML isn't enough

## Testing Tools

- **WAVE**: Browser extension for quick checks
- **Lighthouse**: Built into Chrome DevTools
- **axe DevTools**: Comprehensive accessibility testing
- **Screen Readers**: Test with NVDA or VoiceOver

## Conclusion

Building accessible applications is not just about compliance - it's about creating better experiences for everyone. Start with these fundamentals and continuously improve.`,
    author: 'Emily Rodriguez',
    date: '2024-12-05',
    readTime: '7 min read',
    category: 'Accessibility',
    tags: ['Accessibility', 'A11y', 'UX', 'Best Practices'],
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop'
  },
  {
    id: '4',
    title: 'CSS Architecture Patterns: BEM vs. Utility-First',
    excerpt: 'Explore different CSS architecture approaches and find the right methodology for your project.',
    content: `# CSS Architecture Patterns: BEM vs. Utility-First

Choosing the right CSS architecture is crucial for maintaining scalable, maintainable stylesheets. Let's compare two popular approaches.

## BEM (Block Element Modifier)

BEM is a naming convention that makes CSS classes reusable and modular.

### Syntax

\`\`\`css
.block { }
.block__element { }
.block--modifier { }
\`\`\`

### Example

\`\`\`html
<div class="card">
  <div class="card__header">
    <h2 class="card__title">Card Title</h2>
  </div>
  <div class="card__content">
    <p>Card content goes here</p>
  </div>
  <button class="card__button card__button--primary">
    Action
  </button>
</div>
\`\`\`

### Pros

- Clear naming convention
- Reusable components
- Low specificity
- Easy to understand

### Cons

- Can be verbose
- Requires discipline
- Limited flexibility

## Utility-First (Tailwind CSS)

Utility-first CSS provides small, single-purpose classes that can be composed together.

### Example

\`\`\`html
<div class="bg-white rounded-lg shadow-md p-6">
  <div class="border-b pb-4 mb-4">
    <h2 class="text-xl font-bold text-gray-900">Card Title</h2>
  </div>
  <p class="text-gray-600 mb-4">Card content goes here</p>
  <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
    Action
  </button>
</div>
\`\`\`

### Pros

- Rapid development
- Consistent design
- No custom CSS needed
- Easy to maintain

### Cons

- HTML can get verbose
- Learning curve
- Style duplication

## Which to Choose?

### Choose BEM if:

- You prefer semantic class names
- You have a design system
- You want complete control over CSS

### Choose Utility-First if:

- You want to move fast
- You value consistency
- You don't want to write custom CSS

## Conclusion

Both approaches have their strengths. The best choice depends on your team, project, and preferences. Many teams even combine both approaches.`,
    author: 'David Kim',
    date: '2024-11-28',
    readTime: '5 min read',
    category: 'CSS',
    tags: ['CSS', 'BEM', 'Tailwind', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=600&fit=crop'
  },
  {
    id: '5',
    title: 'TypeScript Best Practices for Large-Scale Applications',
    excerpt: 'Discover essential TypeScript patterns and practices for building maintainable, type-safe applications at scale.',
    content: `# TypeScript Best Practices for Large-Scale Applications

TypeScript has become the de facto standard for building robust JavaScript applications. Here's how to use it effectively in large projects.

## Type System Fundamentals

### Avoid Any

The \`any\` type defeats the purpose of TypeScript. Use \`unknown\` instead when you don't know the type:

\`\`\`typescript
// Bad
function process(data: any) {
  return data.value
}

// Good
function process(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return (data as { value: string }).value
  }
  throw new Error('Invalid data')
}
\`\`\`

### Use Strict Mode

Always enable strict mode in your tsconfig:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\`

## Architecture Patterns

### Domain Types

Define types that reflect your business domain:

\`\`\`typescript
type UserId = string & { readonly __brand: unique symbol }

function createUserId(id: string): UserId {
  return id as UserId
}

type User = {
  id: UserId
  name: string
  email: string
}
\`\`\`

### Type Guards

Create reusable type guards for runtime checks:

\`\`\`typescript
function isUser(data: unknown): data is User {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    'name' in data &&
    'email' in data
  )
}
\`\`\`

## Advanced Patterns

### Discriminated Unions

Use discriminated unions for type-safe state management:

\`\`\`typescript
type AsyncState<T, E = Error> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: E }
\`\`\`

### Generic Components

Create reusable, type-safe components:

\`\`\`typescript
interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
}

function DataTable<T>({ data, columns }: DataTableProps<T>) {
  // Implementation
}
\`\`\`

## Conclusion

TypeScript's powerful type system can help you build more reliable applications. Follow these best practices to get the most out of it.`,
    author: 'Alex Turner',
    date: '2024-11-20',
    readTime: '9 min read',
    category: 'TypeScript',
    tags: ['TypeScript', 'Type Safety', 'Best Practices', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop'
  },
  {
    id: '6',
    title: 'The Psychology of User Interface Design',
    excerpt: 'Understanding how users think and perceive interfaces is key to creating intuitive, engaging experiences.',
    content: `# The Psychology of User Interface Design

Great UI design is not just about aesthetics - it's about understanding human psychology and designing interfaces that work with our cognitive processes.

## Gestalt Principles

The Gestalt principles describe how humans perceive visual elements.

### Proximity

Elements close together are perceived as related.

\`\`\`
[Image][Label]  // Related
[Image]
[Label]         // Less related
\`\`\`

### Similarity

Similar elements are perceived as belonging together.

Use consistent:
- Colors
- Shapes
- Typography
- Spacing

### Continuity

The eye follows continuous lines and curves.

Arrange elements to guide the user's attention naturally through the interface.

## Cognitive Load Theory

Cognitive load refers to the mental effort required to complete a task.

### Reduce Extraneous Load

- Minimize distractions
- Use familiar patterns
- Avoid unnecessary information

### Manage Intrinsic Load

- Break complex tasks into steps
- Use progressive disclosure
- Provide clear feedback

### Optimize Germane Load

- Show relationships between elements
- Use examples and analogies
- Provide clear mental models

## Hick's Law

The time to make a decision increases with the number and complexity of choices.

### Apply It

- Limit menu items to 7 ± 2
- Group related options
- Use progressive disclosure

## Fitts's Law

The time to acquire a target is a function of the distance to and size of the target.

### Apply It

- Make important buttons larger
- Place frequently used items closer
- Increase touch targets for mobile

## Conclusion

By understanding psychological principles, you can design interfaces that feel natural and intuitive. Always test with real users to validate your design decisions.`,
    author: 'Jessica Lee',
    date: '2024-11-15',
    readTime: '6 min read',
    category: 'Design',
    tags: ['UI Design', 'Psychology', 'UX', 'Cognitive Science'],
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=800&h=600&fit=crop'
  }
]

const categories = [
  { name: 'Technology', count: 12 },
  { name: 'React', count: 8 },
  { name: 'CSS', count: 6 },
  { name: 'TypeScript', count: 5 },
  { name: 'Design', count: 7 },
  { name: 'Accessibility', count: 4 }
]

const popularTags = [
  'Web Development', 'React', 'TypeScript', 'CSS', 'UX Design',
  'Performance', 'Accessibility', 'Best Practices', 'AI', 'Next.js'
]

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set())

  const toggleLike = (postId: string) => {
    const newLiked = new Set(likedPosts)
    if (newLiked.has(postId)) {
      newLiked.delete(postId)
    } else {
      newLiked.add(postId)
    }
    setLikedPosts(newLiked)
  }

  const toggleBookmark = (postId: string) => {
    const newBookmarked = new Set(bookmarkedPosts)
    if (newBookmarked.has(postId)) {
      newBookmarked.delete(postId)
    } else {
      newBookmarked.add(postId)
    }
    setBookmarkedPosts(newBookmarked)
  }

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    const matchesTag = !selectedTag || post.tags.includes(selectedTag)
    return matchesSearch && matchesCategory && matchesTag
  })

  const featuredPost = blogPosts.find(post => post.featured)

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    if (!isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 to-white dark:from-gray-900 dark:to-gray-950">
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="mx-auto max-w-4xl px-4 flex h-16 items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedPost(null)}
              className="gap-2 text-emerald-600 hover:text-emerald-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleLike(selectedPost.id)}
              >
                <Heart
                  className={`h-5 w-5 ${likedPosts.has(selectedPost.id) ? 'fill-red-500 text-red-500' : ''}`}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleBookmark(selectedPost.id)}
              >
                <Bookmark
                  className={`h-5 w-5 ${bookmarkedPosts.has(selectedPost.id) ? 'fill-emerald-500 text-emerald-500' : ''}`}
                />
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-4xl px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0 hover:from-emerald-600 hover:to-emerald-700">
                {selectedPost.category}
              </Badge>
              <h1 className="text-4xl font-bold mb-4 leading-tight bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                {selectedPost.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm">
                    {selectedPost.author.charAt(0)}
                  </div>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">{selectedPost.author}</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{new Date(selectedPost.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>
            </div>

            <div className="mb-8 rounded-xl overflow-hidden shadow-xl">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            <div className="prose prose-lg prose-gray dark:prose-invert max-w-none">
              {selectedPost.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={idx} className="text-2xl font-bold mt-8 mb-4 text-emerald-600 dark:text-emerald-400">{paragraph.substring(3)}</h2>
                } else if (paragraph.startsWith('### ')) {
                  return <h3 key={idx} className="text-xl font-bold mt-6 mb-3 text-gray-800 dark:text-gray-200">{paragraph.substring(4)}</h3>
                } else if (paragraph.startsWith('# ')) {
                  return <h1 key={idx} className="text-3xl font-bold mt-8 mb-4 bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">{paragraph.substring(2)}</h1>
                } else if (paragraph.startsWith('- ')) {
                  return <li key={idx} className="ml-6 mb-2 text-gray-700 dark:text-gray-300">{paragraph.substring(2)}</li>
                } else if (paragraph.startsWith('```') || paragraph.startsWith('    ')) {
                  return null
                } else if (paragraph.includes('**') && paragraph.includes('***')) {
                  const parts = paragraph.split('***')
                  return (
                    <p key={idx} className="mb-4">
                      <strong className="text-emerald-600 dark:text-emerald-400">{parts[0].replace(/\*\*/g, '')}</strong>{parts[1] || ''}
                    </p>
                  )
                } else if (paragraph.includes('**')) {
                  return (
                    <p key={idx} className="mb-4 font-semibold text-gray-800 dark:text-gray-200">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  )
                } else if (paragraph.startsWith('```tsx') || paragraph.startsWith('```css') || paragraph.startsWith('```html') || paragraph.startsWith('```typescript')) {
                  return null
                } else {
                  return <p key={idx} className="mb-4 leading-7 text-gray-700 dark:text-gray-300">{paragraph}</p>
                }
              })}
            </div>

            <div className="mt-8 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </article>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 via-white to-white dark:from-gray-900 dark:via-gray-900 dark:to-gray-950 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-6xl px-4 flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <motion.h1
              className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              DevBlog
            </motion.h1>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Home</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Articles</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">About</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Contact</a>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-b bg-white dark:bg-gray-900"
        >
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-4">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Home</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Articles</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">About</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">Contact</a>
          </nav>
        </motion.div>
      )}

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="text-center mb-12">
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-white dark:via-emerald-400 dark:to-teal-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Insights for Modern Developers
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Explore the latest in web development, design, and technology
            </motion.p>
          </div>

          <div className="mx-auto max-w-2xl mb-8 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground text-emerald-500" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-10 focus-visible:ring-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <Badge className="mb-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">Featured</Badge>
              <Card className="overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 group border-emerald-200 dark:border-emerald-800"
                onClick={() => setSelectedPost(featuredPost)}>
                <div className="grid md:grid-cols-2">
                  <div className="aspect-video md:aspect-auto">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <Badge variant="secondary" className="w-fit mb-4 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 border-0">
                      {featuredPost.category}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-semibold text-xs">
                          {featuredPost.author.charAt(0)}
                        </div>
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">{featuredPost.author}</span>
                      </div>
                      <span>•</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No articles found matching your search.</p>
                  </div>
                ) : (
                  filteredPosts.map((post, idx) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + (idx * 0.05) }}
                    >
                      <Card
                        className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 group border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700"
                        onClick={() => setSelectedPost(post)}
                      >
                        <div className="grid md:grid-cols-2">
                          <div className="aspect-video md:aspect-auto">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-6">
                            <div className="flex items-center gap-2 mb-3">
                              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900 dark:text-emerald-300 dark:hover:bg-emerald-800 border-0">
                                {post.category}
                              </Badge>
                              <span className="text-sm text-muted-foreground text-emerald-600 dark:text-emerald-400">{post.readTime}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                              {post.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 line-clamp-2">
                              {post.excerpt}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-sm">
                                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-semibold text-xs">
                                  {post.author.charAt(0)}
                                </div>
                                <span className="text-muted-foreground text-emerald-600 dark:text-emerald-400">{post.author}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))
                )}
              </motion.div>
            </div>

            <aside className="space-y-6">
              <Card className="border-emerald-200 dark:border-emerald-800">
                <CardHeader>
                  <CardTitle className="text-emerald-600 dark:text-emerald-400">Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category.name}
                        onClick={() => setSelectedCategory(
                          selectedCategory === category.name ? null : category.name
                        )}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === category.name
                            ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white'
                            : 'hover:bg-emerald-50 dark:hover:bg-emerald-950'
                        }`}
                      >
                        <span>{category.name}</span>
                        <Badge variant={selectedCategory === category.name ? 'secondary' : 'outline'} className={selectedCategory === category.name ? 'bg-white/20 text-white border-0' : 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'}>
                          {category.count}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 dark:border-emerald-800">
                <CardHeader>
                  <CardTitle className="text-emerald-600 dark:text-emerald-400">Popular Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map(tag => (
                      <Badge
                        key={tag}
                        variant={selectedTag === tag ? 'default' : 'outline'}
                        className={`cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900 ${
                          selectedTag === tag 
                            ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0' 
                            : 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                        }`}
                        onClick={() => setSelectedTag(
                          selectedTag === tag ? null : tag
                        )}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 border-0">
                <CardHeader>
                  <CardTitle className="text-white">Newsletter</CardTitle>
                  <CardDescription className="text-emerald-100">
                    Get the latest articles delivered to your inbox
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input placeholder="Enter your email" type="email" className="bg-white/90 focus-visible:ring-white" />
                  <Button className="w-full bg-white text-emerald-600 hover:bg-emerald-50">
                    Subscribe
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 dark:border-emerald-800">
                <CardHeader>
                  <CardTitle className="text-emerald-600 dark:text-emerald-400">Connect</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                      <a href="#" aria-label="Twitter">
                        <Twitter className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                      <a href="#" aria-label="GitHub">
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                      <a href="#" aria-label="LinkedIn">
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" className="text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                      <a href="mailto:hello@example.com" aria-label="Email">
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>

        <section className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 text-white">Ready to Level Up?</h2>
            <p className="text-emerald-100 mb-8 text-lg">
              Join thousands of developers improving their skills every week
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Input
                placeholder="Enter your email"
                type="email"
                className="max-w-md bg-white/90 focus-visible:ring-white"
              />
              <Button size="lg" className="min-w-[150px] bg-white text-emerald-600 hover:bg-emerald-50">
                Subscribe Now
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white dark:bg-gray-900 mt-auto">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-lg bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">DevBlog</h3>
              <p className="text-sm text-muted-foreground">
                Sharing knowledge and insights for modern web developers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-emerald-600 dark:text-emerald-400">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Articles</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-emerald-600 dark:text-emerald-400">Categories</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Technology</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Design</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Best Practices</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-emerald-600 dark:text-emerald-400">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 DevBlog. Developed by Artl Studio, LLC.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                <a href="#" aria-label="Twitter">
                  <Twitter className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                <a href="#" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                <a href="#" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950" asChild>
                <a href="#" aria-label="RSS Feed">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
