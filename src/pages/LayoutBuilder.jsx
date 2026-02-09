import { motion } from 'framer-motion';

const LayoutBuilder = () => {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between border-b border-[#e7ebf3] dark:border-slate-800 px-8 py-4 bg-white dark:bg-card-dark shrink-0 z-10"
      >
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <span className="material-symbols-outlined text-2xl">view_quilt</span>
          </div>
          <div>
            <h2 className="text-[#0d121b] dark:text-white text-xl font-bold leading-tight">Layout Builder</h2>
            <p className="text-[#4c669a] dark:text-gray-400 text-sm">Define global page structures</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-card-dark border border-[#cfd7e7] dark:border-slate-700 text-[#0d121b] dark:text-white rounded-lg text-sm font-medium hover:bg-[#f8f9fc] dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-xl">help</span>
            <span>Docs</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-md hover:bg-blue-700 transition-colors">
            <span className="material-symbols-outlined text-xl">add</span>
            <span>Create New Layout</span>
          </button>
        </div>
      </motion.header>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Controls & Stats */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-[#0d121b] dark:text-white">Layout Definitions</h3>
              <p className="text-[#4c669a] dark:text-gray-400">Manage your library of page structures. Set defaults for new client instances.</p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-80">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4c669a] material-symbols-outlined">search</span>
                <input className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-card-dark border border-[#cfd7e7] dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary placeholder:text-gray-400 dark:text-white" placeholder="Search layouts..." type="text"/>
              </div>
              <button className="p-2.5 bg-white dark:bg-card-dark border border-[#cfd7e7] dark:border-slate-700 rounded-lg text-[#4c669a] hover:text-primary hover:border-primary transition-colors">
                <span className="material-symbols-outlined">filter_list</span>
              </button>
            </div>
          </div>

          {/* Layout Grid */}
          <motion.div
             initial="hidden"
             animate="visible"
             variants={{
               hidden: { opacity: 0 },
               visible: {
                 opacity: 1,
                 transition: { staggerChildren: 0.1 }
               }
             }}
             className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {/* Card 1: Default Business (Active System Default) */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-white dark:bg-card-dark rounded-xl border border-primary/30 shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary border border-blue-100 dark:border-blue-900/30">
                      <span className="material-symbols-outlined">domain</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0d121b] dark:text-white">Default Business</h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
                          System Default
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <button className="text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
                {/* Mini Preview Schematic */}
                <div className="w-full aspect-video bg-[#f8f9fc] dark:bg-slate-900 rounded-lg border border-[#e7ebf3] dark:border-slate-800 flex flex-col overflow-hidden p-2 gap-1 relative">
                  <div className="h-3 w-full bg-blue-200 dark:bg-blue-900/50 rounded-sm"></div> {/* Header */}
                  <div className="flex-1 w-full bg-gray-100 dark:bg-slate-800 rounded-sm flex items-center justify-center">
                    <div className="w-2/3 h-1/2 bg-gray-200/50 dark:bg-slate-700/50 rounded-sm"></div>
                  </div> {/* Content */}
                  <div className="h-6 w-full bg-gray-800 dark:bg-slate-950 rounded-sm"></div> {/* Footer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#f0f2f5] dark:border-slate-800">
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">web_asset</span> Header Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Corp-Header-V2">Corp-Header-V2</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">dock_to_bottom</span> Footer Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Standard-Footer-Legal">Standard-Footer-Legal</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/50 px-5 py-3 border-t border-[#e7ebf3] dark:border-slate-800 flex items-center justify-between">
                <label className="inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" disabled type="checkbox"/>
                  <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  <span className="ms-2 text-xs font-medium text-primary">Default Active</span>
                </label>
                <button className="text-xs font-semibold text-[#4c669a] dark:text-gray-400 hover:text-primary flex items-center gap-1">
                    Edit Layout <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </motion.div>

            {/* Card 2: Marketing Landing */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-white dark:bg-card-dark rounded-xl border border-[#e7ebf3] dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col relative overflow-hidden group">
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900/30">
                      <span className="material-symbols-outlined">campaign</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0d121b] dark:text-white">Marketing Landing</h4>
                      <p className="text-xs text-[#4c669a] dark:text-gray-400">Updated 2 days ago</p>
                    </div>
                  </div>
                  <div className="relative">
                    <button className="text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
                {/* Mini Preview Schematic */}
                <div className="w-full aspect-video bg-[#f8f9fc] dark:bg-slate-900 rounded-lg border border-[#e7ebf3] dark:border-slate-800 flex flex-col overflow-hidden relative">
                  <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAqCI8ttwVXa5GmftueFPpi9QQu5Mx6Jgz1-3w466TQnoX_65svdo3jO3WTv2xbOoP4S4jpdkdYWVU_kBtevQ73wt_oFMzVQ6o1EtdeaApXqC8m8iDtndhJTGUDsVk1ESz67tEQcJdBqmmoXzkEbcNipDC2RoSJtVf1z53E4NfU2EdDFGRl0pcNl9qxmiP7AUhHB5sc7MoTklOzhwUYiskCQ3uf4kxNdaEmF7dai9ha6LDsha8EWBG5NlavL5xLm5GAxyhxBtgUsgo')" }}></div>
                  <div className="relative z-10 flex flex-col h-full p-2 gap-1">
                    <div className="h-4 w-full bg-transparent border border-dashed border-gray-400 rounded-sm flex items-center justify-center text-[8px] text-gray-500 font-medium">Overlay Header</div>
                    <div className="flex-1 w-full bg-white/50 dark:bg-slate-800/50 rounded-sm border border-gray-200 dark:border-slate-700"></div>
                    <div className="h-4 w-full bg-purple-100 dark:bg-purple-900/50 rounded-sm"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#f0f2f5] dark:border-slate-800">
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">web_asset</span> Header Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Hero-Overlay-Nav">Hero-Overlay-Nav</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">dock_to_bottom</span> Footer Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Minimal-Social">Minimal-Social</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/50 px-5 py-3 border-t border-[#e7ebf3] dark:border-slate-800 flex items-center justify-between">
                <label className="inline-flex items-center cursor-pointer group/toggle">
                  <input className="sr-only peer" type="checkbox"/>
                  <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  <span className="ms-2 text-xs font-medium text-gray-500 dark:text-gray-400 group-hover/toggle:text-[#0d121b] dark:group-hover/toggle:text-white">Set Default</span>
                </label>
                <button className="text-xs font-semibold text-[#4c669a] dark:text-gray-400 hover:text-primary flex items-center gap-1">
                    Edit Layout <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </motion.div>

            {/* Card 3: Blog Standard */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-white dark:bg-card-dark rounded-xl border border-[#e7ebf3] dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col relative overflow-hidden group">
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-900/30">
                      <span className="material-symbols-outlined">article</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0d121b] dark:text-white">Blog Standard</h4>
                      <p className="text-xs text-[#4c669a] dark:text-gray-400">Updated 1 week ago</p>
                    </div>
                  </div>
                  <div className="relative">
                    <button className="text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
                {/* Mini Preview Schematic */}
                <div className="w-full aspect-video bg-[#f8f9fc] dark:bg-slate-900 rounded-lg border border-[#e7ebf3] dark:border-slate-800 flex flex-col overflow-hidden p-2 gap-2 relative">
                  <div className="h-3 w-full bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-sm shadow-sm sticky top-0"></div>
                  <div className="flex-1 flex gap-2 w-full">
                    <div className="w-2/3 h-full bg-gray-100 dark:bg-slate-800 rounded-sm"></div>
                    <div className="w-1/3 h-full bg-gray-200/60 dark:bg-slate-700/60 rounded-sm"></div>
                  </div>
                  <div className="h-4 w-full bg-gray-800 dark:bg-slate-950 rounded-sm"></div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#f0f2f5] dark:border-slate-800">
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">web_asset</span> Header Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Sticky-Nav-White">Sticky-Nav-White</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4c669a] dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">dock_to_bottom</span> Footer Block
                    </p>
                    <p className="text-sm font-semibold text-[#0d121b] dark:text-white truncate" title="Newsletter-Big">Newsletter-Big</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/50 px-5 py-3 border-t border-[#e7ebf3] dark:border-slate-800 flex items-center justify-between">
                <label className="inline-flex items-center cursor-pointer group/toggle">
                  <input className="sr-only peer" type="checkbox"/>
                  <div className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  <span className="ms-2 text-xs font-medium text-gray-500 dark:text-gray-400 group-hover/toggle:text-[#0d121b] dark:group-hover/toggle:text-white">Set Default</span>
                </label>
                <button className="text-xs font-semibold text-[#4c669a] dark:text-gray-400 hover:text-primary flex items-center gap-1">
                    Edit Layout <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </motion.div>

            {/* Card 4: Empty/Add New Placeholder */}
            <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-transparent border-2 border-dashed border-[#cfd7e7] dark:border-slate-700 rounded-xl flex flex-col items-center justify-center p-8 gap-4 hover:border-primary hover:bg-primary/5 transition-colors group cursor-pointer min-h-[360px]">
              <div className="size-16 rounded-full bg-white dark:bg-slate-800 border border-[#cfd7e7] dark:border-slate-700 flex items-center justify-center text-[#4c669a] dark:text-gray-400 shadow-sm group-hover:text-primary group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">add</span>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-[#0d121b] dark:text-white text-lg group-hover:text-primary transition-colors">Create New Layout</h4>
                <p className="text-[#4c669a] dark:text-gray-400 text-sm mt-1 px-4">Design a new page structure from scratch</p>
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LayoutBuilder;
