import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Mail, Github, Eye, Heart } from 'lucide-react';
import { posts, Post } from './data';

type ViewState = 'home' | 'blog' | 'post';

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Scroll to top when view or post changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, selectedPost]);

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
    if (newView !== 'post') setSelectedPost(null);
  };

  const handlePostSelect = (post: Post) => {
    setSelectedPost(post);
    setView('post');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-md border-b border-[#d2d2d7]/30">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <button 
            onClick={() => handleNavigate('home')}
            className="text-lg font-semibold tracking-tight text-[#1d1d1f] hover:opacity-70 transition-opacity"
          >
            Minimalist.
          </button>
          <nav className="flex gap-6 text-sm font-medium text-[#86868b]">
            <button 
              onClick={() => handleNavigate('home')} 
              className={`${view === 'home' ? 'text-[#1d1d1f]' : 'hover:text-[#1d1d1f]'} transition-colors`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('blog')} 
              className={`${view === 'blog' || view === 'post' ? 'text-[#1d1d1f]' : 'hover:text-[#1d1d1f]'} transition-colors`}
            >
              Blog
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-16 md:py-24">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <div key="home">
              <Home onNavigate={() => handleNavigate('blog')} onPostSelect={handlePostSelect} />
            </div>
          )}
          {view === 'blog' && (
            <div key="blog">
              <PostList onSelect={handlePostSelect} />
            </div>
          )}
          {view === 'post' && selectedPost && (
            <div key="post">
              <PostDetail post={selectedPost} onBack={() => handleNavigate('blog')} />
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-3xl mx-auto px-6 py-12 border-t border-[#d2d2d7]/30 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-[#86868b]">
        <p>© {new Date().getFullYear()} Minimalist Blog. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="mailto:ShimperPie1@gmail.com" className="hover:text-[#1d1d1f] transition-colors flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" /> ShimperPie1@gmail.com
          </a>
          <a href="#" className="hover:text-[#1d1d1f] transition-colors flex items-center gap-1.5">
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

function Home({ onNavigate, onPostSelect }: { onNavigate: () => void, onPostSelect: (post: Post) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="space-y-24"
    >
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        <div className="shrink-0">
          {/* Note: Replace this src with your actual uploaded image path, e.g., "/avatar.jpg" */}
          <img 
            src="https://api.dicebear.com/7.x/notionists/svg?seed=ShimperPie" 
            alt="Profile" 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-sm border border-[#d2d2d7]/30"
          />
        </div>
        <div className="space-y-5 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">
            Hi, I'm ShimperPie.
          </h1>
          <p className="text-lg text-[#86868b] leading-relaxed">
            I'm a first-year Computer Science student at the University of Toronto. 
            I'm passionate about building elegant software, exploring new technologies, 
            and writing about my journey in tech.
          </p>
          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4">
            <button 
              onClick={onNavigate}
              className="px-6 py-2.5 bg-[#1d1d1f] text-white rounded-full text-sm font-medium hover:bg-[#1d1d1f]/80 transition-colors flex items-center gap-2"
            >
              Read my blog <ArrowRight className="w-4 h-4" />
            </button>
            <a 
              href="mailto:ShimperPie1@gmail.com" 
              className="px-6 py-2.5 bg-[#f5f5f7] text-[#1d1d1f] rounded-full text-sm font-medium hover:bg-[#e8e8ed] transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-8">Education</h2>
        <div className="space-y-0">
          {/* UofT */}
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full border border-[#d2d2d7]/50 bg-white flex items-center justify-center overflow-hidden shrink-0 z-10">
                <img src="/uoft.png"alt="UofT" className="w-8 h-8 object-contain" />
              </div>
              <div className="w-[2px] h-full bg-[#d2d2d7]/30 my-2"></div>
            </div>
            <div className="pb-10 pt-1">
              <h3 className="text-lg font-semibold text-[#1d1d1f]">University of Toronto (UofT)</h3>
              <p className="text-[#86868b] text-sm mt-1">B.S. Computer Science &middot; 2026 - 2030</p>
              <p className="mt-3 text-[#1d1d1f]/80 leading-relaxed">
                First-year student focusing on software engineering, algorithms, and systems design. 
                Excited to explore the intersection of design and technology.
              </p>
            </div>
          </div>
          
          {/* Guanghua Qidi */}
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full border border-[#d2d2d7]/50 bg-white flex items-center justify-center overflow-hidden shrink-0 z-10">
                <img src="https://ui-avatars.com/api/?name=GQ&background=fff&color=1d1d1f&bold=true" alt="Guanghua Qidi" className="w-full h-full object-cover" />
              </div>
              <div className="w-[2px] h-full bg-[#d2d2d7]/30 my-2"></div>
            </div>
            <div className="pb-10 pt-1">
              <h3 className="text-lg font-semibold text-[#1d1d1f]">Guanghua Qidi College</h3>
              <p className="text-[#86868b] text-sm mt-1">High School &middot; 2023 - 2026</p>
            </div>
          </div>

          {/* Jincai North */}
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full border border-[#d2d2d7]/50 bg-white flex items-center justify-center overflow-hidden shrink-0 z-10">
                <img src="https://ui-avatars.com/api/?name=JC&background=fff&color=1d1d1f&bold=true" alt="Jincai North" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="pb-2 pt-1">
              <h3 className="text-lg font-semibold text-[#1d1d1f]">Shanghai Jincai North Secondary School</h3>
              <p className="text-[#86868b] text-sm mt-1">Middle School &middot; 2019 - 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Path Section */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-8">Career Path</h2>
        <div className="space-y-6">
          {/* Card 1 */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 p-6 md:p-8 rounded-3xl bg-[#fbfbfd] border border-[#d2d2d7]/30 hover:shadow-lg hover:shadow-black/5 transition-all">
            <div className="hidden md:flex shrink-0 w-8 h-8 rounded-full border-2 border-[#548c8c] items-center justify-center text-sm font-medium text-[#548c8c] bg-[#548c8c]/10">
              1
            </div>
            <div className="flex-1 space-y-5">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="flex gap-4 items-center">
                  <img src="https://logo.clearbit.com/ucl.ac.uk" alt="UCL" className="w-12 h-12 rounded-xl border border-[#d2d2d7]/30 object-cover bg-white" />
                  <div>
                    <h3 className="text-xl font-semibold text-[#1d1d1f]">UCL Computer Science</h3>
                    <p className="text-[#86868b] text-sm mt-0.5">Quant Researcher Assistant</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f5f5f7] rounded-full text-sm text-[#86868b] font-medium w-fit">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#548c8c]" />
                  2026年2月 – 2026年3月
                </div>
              </div>
              <div className="text-[#1d1d1f]/80 text-sm leading-relaxed space-y-4">
                <p>(intern role & team leader) Working towards a fund targeting emerging markets/assets using Python, C++ and Rust. Managing a team over 20. Supported by Professor Philip Treleaven.</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Researching quant strategies regarding emerging markets (Vietnam, Indonesia, etc.) and assets (commodity futures, crypto, exotic assets, etc.)</li>
                  <li>Building a complete quant system including data ingestion, forecasting, risking, optimizing, executing and optimizing.</li>
                  <li>Leveraging SOTA ML techniques including multi-agent LLM to build the modules, using tools such as XGBoost and pytorch.</li>
                  <li>Refactoring python-validated prototype using C++ and Rust, and utilizing Onnx Runtime to accelerate the model inference.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 p-6 md:p-8 rounded-3xl bg-[#fbfbfd] border border-[#d2d2d7]/30 hover:shadow-lg hover:shadow-black/5 transition-all">
            <div className="hidden md:flex shrink-0 w-8 h-8 rounded-full border-2 border-[#548c8c] items-center justify-center text-sm font-medium text-[#548c8c] bg-[#548c8c]/10">
              2
            </div>
            <div className="flex-1 space-y-5">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="flex gap-4 items-center">
                  <img src="https://logo.clearbit.com/intel.com" alt="Intel" className="w-12 h-12 rounded-xl border border-[#d2d2d7]/30 object-cover bg-white" />
                  <div>
                    <h3 className="text-xl font-semibold text-[#1d1d1f]">Intel</h3>
                    <p className="text-[#86868b] text-sm mt-0.5">Software Engineer Intern, Rendering</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f5f5f7] rounded-full text-sm text-[#86868b] font-medium w-fit">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#548c8c]" />
                  2025年10月 – 2026年3月
                </div>
              </div>
              <div className="text-[#1d1d1f]/80 text-sm leading-relaxed space-y-4">
                <p>(Intern role) Worked on Graphics Pipeline with Unity Engine, using C# and HLSL shader language.</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Implemented rendering pipeline and HLSL shaders to deliver a toon shader solution.</li>
                  <li>Profiled the game with Renderdoc, detected the GPU bound and applied ML-based upscaling to improve performance.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-8">Selected Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project 1 */}
          <div className="p-6 rounded-3xl bg-white border border-[#d2d2d7]/30 hover:shadow-lg hover:shadow-black/5 transition-all group cursor-pointer flex flex-col h-full">
            <div className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center mb-4 group-hover:bg-[#0066cc]/10 transition-colors">
              <Github className="w-5 h-5 text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors" />
            </div>
            <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2 group-hover:text-[#0066cc] transition-colors">Project Name</h3>
            <p className="text-[#86868b] mb-6 line-clamp-2 flex-grow">
              A brief description of the project. What problem does it solve? What technologies did you use?
            </p>
            <div className="flex items-center text-sm font-medium text-[#1d1d1f] mt-auto">
              View Project <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          
          {/* Project 2 */}
          <div className="p-6 rounded-3xl bg-white border border-[#d2d2d7]/30 hover:shadow-lg hover:shadow-black/5 transition-all group cursor-pointer flex flex-col h-full">
            <div className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center mb-4 group-hover:bg-[#0066cc]/10 transition-colors">
              <Github className="w-5 h-5 text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors" />
            </div>
            <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2 group-hover:text-[#0066cc] transition-colors">Another Project</h3>
            <p className="text-[#86868b] mb-6 line-clamp-2 flex-grow">
              Another brief description. Keep it concise and focus on the impact or the technical challenge.
            </p>
            <div className="flex items-center text-sm font-medium text-[#1d1d1f] mt-auto">
              View Project <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function PostList({ onSelect }: { onSelect: (post: Post) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="space-y-16"
    >
      <div className="space-y-4 mb-20">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">
          Writing on design, <br className="hidden md:block" />
          technology, and clarity.
        </h1>
        <p className="text-lg text-[#86868b] max-w-xl leading-relaxed">
          Thoughts and perspectives on creating elegant, user-centered experiences in a complex digital world.
        </p>
      </div>

      <div className="space-y-12">
        {posts.map((post) => (
          <article 
            key={post.id} 
            className="group cursor-pointer"
            onClick={() => onSelect(post)}
          >
            <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
              <time className="text-sm font-medium text-[#86868b] shrink-0 md:w-32">
                {post.date}
              </time>
              <div className="space-y-2">
                <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors">
                  {post.title}
                </h2>
                <p className="text-[#86868b] leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  );
}

function PostDetail({ post, onBack }: { post: Post; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors mb-12 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to articles
      </button>

      <article>
        <header className="space-y-4 mb-12">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-[#86868b]">
            <time>{post.date}</time>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        <div className="prose prose-lg prose-neutral max-w-none text-[#1d1d1f] leading-relaxed">
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.trim().startsWith('### ')) {
              return (
                <h3 key={idx} className="text-2xl font-semibold tracking-tight mt-10 mb-4">
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            return (
              <p key={idx} className="mb-6 text-[#1d1d1f]/80">
                {paragraph}
              </p>
            );
          })}
        </div>
      </article>
    </motion.div>
  );
}
