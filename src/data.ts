export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  image: string;
  views: number;
  likes: number;
}

export const posts: Post[] = [
  {
    id: 'cpp-20-metaprogramming',
    title: 'C++ 20: How about metaprogramming...',
    excerpt: 'Exploring the new metaprogramming capabilities introduced in C++20.',
    content: `
Metaprogramming in C++ has always been a powerful, albeit complex, tool. With the introduction of C++20, the landscape has shifted significantly, making it more accessible and expressive.

### Concepts

One of the most anticipated features, Concepts, allows us to constrain template parameters. This means clearer error messages and more robust code. Instead of relying on SFINAE (Substitution Failure Is Not An Error) hacks, we can now explicitly state our intentions.

### Constexpr Everything

C++20 expands what can be done at compile time. More standard library algorithms and containers are now \`constexpr\` friendly, allowing us to shift computation from runtime to compile time, resulting in faster and safer applications.
    `,
    date: 'Oct 12, 2026',
    readTime: '4 min read',
    image: 'https://picsum.photos/seed/cpp/600/400',
    views: 44,
    likes: 2,
  },
  {
    id: 'data-oriented-design',
    title: 'What is Data-Oriented-Design?',
    excerpt: 'A deep dive into DOD and why it matters for performance.',
    content: `
Data-Oriented Design (DOD) is a paradigm that focuses on the data layout and how it's accessed by the hardware, rather than focusing on objects and their behaviors.

### CPU Caches

Modern CPUs are incredibly fast, but memory access is relatively slow. To bridge this gap, CPUs use caches. DOD aims to organize data in memory so that it's cache-friendly. When data is accessed sequentially, the CPU can prefetch it, drastically reducing cache misses and improving performance.

### Struct of Arrays (SoA) vs Array of Structs (AoS)

Traditional Object-Oriented Programming often leads to AoS. DOD often favors SoA, where data of the same type is grouped together. This allows for better vectorization (SIMD) and cache utilization when processing specific components of an entity.
    `,
    date: 'Sep 28, 2026',
    readTime: '3 min read',
    image: 'https://picsum.photos/seed/dod/600/400',
    views: 52,
    likes: 1,
  },
  {
    id: 'introduce-blog-system',
    title: 'Introduce Blog System',
    excerpt: 'How I built this minimalist blog system using React and Tailwind.',
    content: `
Building a personal blog is a rite of passage for many developers. For this iteration, I wanted something incredibly clean, fast, and easy to maintain.

### The Stack

I chose React for its component model and Tailwind CSS for styling. Tailwind allows me to build custom designs without leaving the HTML, which speeds up the development process significantly.

### Minimalism

The design is heavily inspired by Apple's aesthetic. Lots of whitespace, a focus on typography (using the Inter font), and subtle animations using Framer Motion. The goal is to let the content speak for itself without unnecessary distractions.
    `,
    date: 'Sep 15, 2026',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/blog/600/400',
    views: 36,
    likes: 1,
  }
];
