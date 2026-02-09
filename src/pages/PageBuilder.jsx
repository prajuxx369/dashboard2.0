import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PageBuilder = () => {
  const [activeBlock, setActiveBlock] = useState('hero');

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
      {/* Top Navigation - Builder Specific */}
      <header className="flex-none flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center size-8 rounded bg-primary/10 text-primary">
            <span className="material-symbols-outlined">dashboard</span>
          </div>
          <div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Page Builder</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Link className="hover:text-primary transition-colors" to="/clients">Clients</Link>
              <span>/</span>
              <a className="hover:text-primary transition-colors" href="#">Acme Corp</a>
              <span>/</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">Homepage v2</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button className="size-8 flex items-center justify-center rounded bg-white dark:bg-slate-700 shadow-sm text-primary">
            <span className="material-symbols-outlined text-[20px]">desktop_windows</span>
          </button>
          <button className="size-8 flex items-center justify-center rounded text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
            <span className="material-symbols-outlined text-[20px]">tablet_mac</span>
          </button>
          <button className="size-8 flex items-center justify-center rounded text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
            <span className="material-symbols-outlined text-[20px]">smartphone</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 hidden sm:block">Last saved 2 mins ago</span>
          <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                Save Draft
            </button>
          <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold shadow-sm shadow-primary/30 hover:bg-blue-600 transition-colors">
                Publish
            </button>
          <div className="w-px h-8 bg-slate-200 dark:bg-slate-800 mx-1"></div>
          <div className="bg-center bg-no-repeat bg-cover rounded-full size-9 ring-2 ring-white dark:ring-slate-800 cursor-pointer" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAeeGlpW7Z-ynVfiLZTbA5lI3nrkfWTZMD0WXWOmNTxjQRZPq9aJIhmzYEeDGZjQEDq8PyPIhmFKfhLUOQV3J8tBSS50YlpRF6FaD9zIcb4Nd3JuWrryeuA9szCSrWG7ZSY2RXuCBNAiIXNQAIVoemdfJYxHHxbAmyZeocCb-8_nd9Fp-e2qgRJOl9qeLsks_pHqKb5q7PhMevrkRgvY2ceKmlzRItEjebBDXrmYMee4hv-R6KFPnER3Ym8i9vJQV9RYV5HzPsaEuk")' }}></div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Structure & Blocks */}
        <aside className="w-64 flex-none bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-10">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Add Elements</h3>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <span className="material-symbols-outlined text-[18px]">search</span>
              </span>
              <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg py-2 pl-9 pr-4 text-sm focus:ring-2 focus:ring-primary/20 placeholder-slate-400" placeholder="Search blocks..." type="text"/>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            <div className="grid grid-cols-2 gap-3">
              {['view_quilt', 'toc', 'format_quote', 'call_to_action', 'image', 'article'].map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center justify-center gap-2 p-3 rounded border border-slate-200 dark:border-slate-700 hover:border-primary hover:bg-primary/5 cursor-grab active:cursor-grabbing transition-colors group bg-white dark:bg-slate-800"
                >
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">{icon}</span>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Block</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Page Outline</h3>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 px-2 py-1.5 rounded text-slate-400 cursor-not-allowed">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  <span className="text-sm">Header (Global)</span>
                </div>
                <div
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${activeBlock === 'hero' ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                  onClick={() => setActiveBlock('hero')}
                >
                  <span className="material-symbols-outlined text-[16px]">view_quilt</span>
                  <span className="text-sm">Hero: Summer Sale</span>
                </div>
                <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-[16px]">toc</span>
                  <span className="text-sm">Features: 3-Column</span>
                </div>
                <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-[16px]">call_to_action</span>
                  <span className="text-sm">CTA: Newsletter</span>
                </div>
                <div className="flex items-center gap-2 px-2 py-1.5 rounded text-slate-400 cursor-not-allowed">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  <span className="text-sm">Footer (Global)</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Canvas */}
        <main className="flex-1 bg-slate-100 dark:bg-black/20 overflow-y-auto relative p-8 flex justify-center custom-scrollbar">
          {/* Canvas Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-[960px] bg-white dark:bg-slate-900 shadow-xl rounded-lg flex flex-col min-h-[800px] border border-slate-200 dark:border-slate-800"
          >
            {/* Locked Header */}
            <div className="border-b border-dashed border-slate-300 dark:border-slate-700 p-6 opacity-60 hover:opacity-100 transition-opacity group relative">
              <div className="absolute top-2 right-2 flex gap-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-200 text-slate-600">Locked Global Block</span>
              </div>
              <div className="flex items-center justify-between pointer-events-none">
                <div className="font-bold text-xl text-slate-800 dark:text-white">ACME</div>
                <div className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                  <span>Products</span>
                  <span>Solutions</span>
                  <span>Pricing</span>
                </div>
                <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
              </div>
            </div>

            {/* Editable Content Area */}
            <div className="flex-1 flex flex-col p-6 gap-6">
              {/* Active Block */}
              <div
                className={`relative group rounded-lg transition-all ${activeBlock === 'hero' ? 'ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900' : 'border border-transparent hover:border-slate-300 dark:hover:border-slate-600'}`}
                onClick={() => setActiveBlock('hero')}
              >
                {/* Block Toolbar (Hover) */}
                {activeBlock === 'hero' && (
                  <>
                    <div className="absolute -top-3 left-4 bg-primary text-white text-xs px-2 py-0.5 rounded-full z-10 font-medium shadow-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">view_quilt</span>
                        Hero Section
                    </div>
                    <div className="absolute -top-10 right-0 flex bg-slate-800 text-white rounded-md shadow-lg overflow-hidden z-20">
                        <button className="p-2 hover:bg-slate-700" title="Move Up"><span className="material-symbols-outlined text-[18px]">arrow_upward</span></button>
                        <button className="p-2 hover:bg-slate-700" title="Move Down"><span className="material-symbols-outlined text-[18px]">arrow_downward</span></button>
                        <button className="p-2 hover:bg-slate-700" title="Duplicate"><span className="material-symbols-outlined text-[18px]">content_copy</span></button>
                        <button className="p-2 hover:bg-red-600 text-red-200 hover:text-white" title="Delete"><span className="material-symbols-outlined text-[18px]">delete</span></button>
                    </div>
                  </>
                )}

                {/* Block Content Preview */}
                <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">New Season</div>
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white leading-tight max-w-2xl">
                        Capture the Essence of Summer
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl">
                        Our latest collection brings the warmth and vibrancy of the season directly to your wardrobe.
                    </p>
                    <div className="flex gap-4 mt-4">
                        <button className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded">Shop Now</button>
                        <button className="px-6 py-3 bg-transparent border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-bold rounded">View Lookbook</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inactive Block */}
              <div className="relative group border border-transparent hover:border-slate-300 dark:hover:border-slate-600 rounded-lg transition-colors p-2 -m-2">
                <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                    <button className="size-6 flex items-center justify-center bg-white dark:bg-slate-700 shadow rounded border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-primary"><span className="material-symbols-outlined text-[16px]">edit</span></button>
                    <button className="size-6 flex items-center justify-center cursor-grab bg-white dark:bg-slate-700 shadow rounded border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-slate-800"><span className="material-symbols-outlined text-[16px]">drag_indicator</span></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4">
                    <div className="flex flex-col gap-2">
                        <div className="w-10 h-10 rounded bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center mb-2">
                            <span className="material-symbols-outlined">speed</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white">Fast Performance</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Optimized for speed to ensure your users never have to wait.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="w-10 h-10 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center mb-2">
                            <span className="material-symbols-outlined">security</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white">Secure by Design</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Enterprise-grade security features built-in from the ground up.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="w-10 h-10 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center mb-2">
                            <span className="material-symbols-outlined">support</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white">24/7 Support</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Our team is always here to help you succeed with your goals.</p>
                    </div>
                </div>
              </div>

              {/* Drag Target Area */}
              <div className="border-2 border-dashed border-primary/40 bg-primary/5 rounded-lg h-32 flex flex-col items-center justify-center gap-2 text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-[32px]">add_circle</span>
                <span className="font-medium text-sm">Drag blocks here or click to add</span>
              </div>
            </div>

            {/* Locked Footer */}
            <div className="mt-auto border-t border-dashed border-slate-300 dark:border-slate-700 p-6 opacity-60 hover:opacity-100 transition-opacity relative bg-slate-50 dark:bg-slate-950 rounded-b-lg">
                <div className="absolute top-2 right-2 flex gap-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-200 text-slate-600">Locked Global Block</span>
                </div>
                <div className="flex justify-between items-center pointer-events-none">
                    <div className="text-sm text-slate-500">© 2024 Acme Corp. All rights reserved.</div>
                    <div className="flex gap-4">
                        <div className="size-6 bg-slate-300 rounded-full"></div>
                        <div className="size-6 bg-slate-300 rounded-full"></div>
                        <div className="size-6 bg-slate-300 rounded-full"></div>
                    </div>
                </div>
            </div>
          </motion.div>
        </main>

        {/* Right Sidebar: Properties */}
        <aside className="w-80 flex-none bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col z-10 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white">Block Properties</h3>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6 custom-scrollbar">
             {/* Section: Block Info */}
             <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Block Name</label>
                <div className="flex gap-2">
                    <input className="flex-1 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded text-sm focus:ring-primary focus:border-primary" type="text" defaultValue="Hero Section"/>
                    <button className="p-2 text-slate-400 hover:text-primary border border-slate-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                    </button>
                </div>
             </div>
             <hr className="border-slate-100 dark:border-slate-800"/>

             {/* Section: Content Config */}
             <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Content Settings</label>
                <div className="flex flex-col gap-4">
                    <div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-1 block">Heading Alignment</span>
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
                            <button className="flex-1 py-1 rounded shadow-sm bg-white dark:bg-slate-700 text-slate-900 dark:text-white flex justify-center items-center"><span className="material-symbols-outlined text-[18px]">format_align_left</span></button>
                            <button className="flex-1 py-1 rounded hover:bg-white/50 dark:hover:bg-slate-700/50 text-slate-500 flex justify-center items-center"><span className="material-symbols-outlined text-[18px]">format_align_center</span></button>
                            <button className="flex-1 py-1 rounded hover:bg-white/50 dark:hover:bg-slate-700/50 text-slate-500 flex justify-center items-center"><span className="material-symbols-outlined text-[18px]">format_align_right</span></button>
                        </div>
                    </div>
                    <div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-1 block">Badge Text</span>
                        <input className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded text-sm focus:ring-primary focus:border-primary" type="text" defaultValue="New Season"/>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Show Secondary Button</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input defaultChecked className="sr-only peer" type="checkbox"/>
                            <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/30 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </div>
             </div>
             <hr className="border-slate-100 dark:border-slate-800"/>

             {/* Section: Styling */}
             <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Appearance</label>
                <div className="flex flex-col gap-4">
                    <div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-1 block">Background Color</span>
                        <div className="flex items-center gap-2">
                            <div className="size-8 rounded border border-slate-200 dark:border-slate-700 shadow-sm bg-slate-50"></div>
                            <input className="flex-1 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded text-sm font-mono text-slate-500" type="text" defaultValue="#F8FAFC"/>
                        </div>
                    </div>
                    <div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-1 block">Padding (Y-Axis)</span>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-[18px]">vertical_align_center</span>
                            <input className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary" max="100" min="0" type="range" defaultValue="64"/>
                            <span className="text-xs font-mono text-slate-500 w-8 text-right">64px</span>
                        </div>
                    </div>
                </div>
             </div>
             <hr className="border-slate-100 dark:border-slate-800"/>

             <div className="mt-auto bg-blue-50 dark:bg-slate-800/50 p-3 rounded-lg border border-blue-100 dark:border-slate-700">
                <div className="flex gap-2 items-start">
                    <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pro Tip</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Use global styles to maintain consistency across all pages.</p>
                    </div>
                </div>
             </div>
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <button className="w-full flex items-center justify-center gap-2 rounded-lg h-9 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                Reset Changes
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PageBuilder;
