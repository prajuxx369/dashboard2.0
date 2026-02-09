import { motion } from 'framer-motion';

const NewPageWizard = () => {
  return (
    <div className="flex-1 flex flex-col max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6 h-full">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <a className="text-[#4c669a] dark:text-gray-400 hover:text-primary font-medium" href="#">Sites</a>
        <span className="material-symbols-outlined text-[16px] text-[#4c669a] dark:text-gray-500">chevron_right</span>
        <a className="text-[#4c669a] dark:text-gray-400 hover:text-primary font-medium" href="#">Marketing Site</a>
        <span className="material-symbols-outlined text-[16px] text-[#4c669a] dark:text-gray-500">chevron_right</span>
        <span className="text-[#0d121b] dark:text-white font-medium">New Page</span>
      </div>

      {/* Page Title & Stepper */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2 border-b border-[#e7ebf3] dark:border-slate-800/50"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black tracking-tight text-[#0d121b] dark:text-white">Create New Page</h1>
          <p className="text-[#4c669a] dark:text-gray-400">Define page properties and choose a starting layout structure.</p>
        </div>
        {/* Stepper */}
        <div className="flex items-center gap-3 w-full max-w-md">
          <div className="flex flex-col w-full gap-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#4c669a] dark:text-gray-400">
              <span className="text-primary">01. Page Info</span>
              <span>02. Content</span>
              <span>03. Review</span>
            </div>
            <div className="h-2 w-full bg-[#e7ebf3] dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/3 rounded-full shadow-[0_0_10px_rgba(19,91,236,0.5)]"></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Split Layout Form */}
      <div className="flex flex-col xl:flex-row gap-8 mt-2 h-full pb-20">
        {/* Left Panel: Page Configuration */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="w-full xl:w-1/3 flex flex-col gap-6"
        >
          <div className="bg-white dark:bg-card-dark rounded-xl p-6 shadow-sm border border-[#e7ebf3] dark:border-slate-800 h-fit">
            <div className="flex items-center gap-2 mb-6 border-b border-[#e7ebf3] dark:border-slate-800 pb-4">
              <span className="material-symbols-outlined text-primary">edit_document</span>
              <h3 className="text-lg font-bold text-[#0d121b] dark:text-white">Page Details</h3>
            </div>
            <form className="flex flex-col gap-5">
              {/* Internal Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#0d121b] dark:text-white" htmlFor="pageName">Internal Page Name <span className="text-red-500">*</span></label>
                <input className="w-full rounded-lg border-[#e7ebf3] dark:border-slate-700 bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white focus:ring-2 focus:ring-primary focus:border-primary px-4 py-2.5 outline-none transition-all placeholder:text-[#4c669a] dark:placeholder:text-gray-500" id="pageName" placeholder="e.g. Pricing Q3 2024" type="text"/>
                <p className="text-xs text-[#4c669a] dark:text-gray-400">Used internally for organization.</p>
              </div>
              {/* Slug */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#0d121b] dark:text-white" htmlFor="pageSlug">URL Slug <span className="text-red-500">*</span></label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[#4c669a] dark:text-gray-400 text-sm select-none">/</span>
                  <input className="w-full rounded-lg border-[#e7ebf3] dark:border-slate-700 bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white focus:ring-2 focus:ring-primary focus:border-primary pl-7 pr-10 py-2.5 outline-none transition-all placeholder:text-[#4c669a] dark:placeholder:text-gray-500" id="pageSlug" placeholder="pricing" type="text"/>
                  <button className="absolute right-3 text-[#4c669a] hover:text-primary transition-colors" title="Regenerate slug" type="button">
                    <span className="material-symbols-outlined text-[18px]">autorenew</span>
                  </button>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#e7ebf3] dark:border-slate-800">
                <div className="flex items-center justify-between mb-4 cursor-pointer group">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">search</span>
                    <h3 className="text-lg font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">SEO Settings</h3>
                  </div>
                  <span className="material-symbols-outlined text-[#4c669a] group-hover:text-primary transition-colors">expand_more</span>
                </div>
                {/* Meta Title */}
                <div className="flex flex-col gap-1.5 mb-5">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-[#0d121b] dark:text-white" htmlFor="metaTitle">Meta Title</label>
                    <span className="text-xs text-[#4c669a] dark:text-gray-400">0/60</span>
                  </div>
                  <input className="w-full rounded-lg border-[#e7ebf3] dark:border-slate-700 bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white focus:ring-2 focus:ring-primary focus:border-primary px-4 py-2.5 outline-none transition-all placeholder:text-[#4c669a] dark:placeholder:text-gray-500" id="metaTitle" placeholder="Pricing Plans | SaaS Company" type="text"/>
                </div>
                {/* Meta Description */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-[#0d121b] dark:text-white" htmlFor="metaDesc">Meta Description</label>
                    <span className="text-xs text-[#4c669a] dark:text-gray-400">0/160</span>
                  </div>
                  <textarea className="w-full rounded-lg border-[#e7ebf3] dark:border-slate-700 bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white focus:ring-2 focus:ring-primary focus:border-primary px-4 py-2.5 outline-none resize-none transition-all placeholder:text-[#4c669a] dark:placeholder:text-gray-500" id="metaDesc" placeholder="Brief description of the page content for search engines..." rows="4"></textarea>
                </div>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right Panel: Layout Selection */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.3 }}
           className="w-full xl:w-2/3 flex flex-col gap-4"
        >
          {/* Filter Bar */}
          <div className="bg-white dark:bg-card-dark rounded-xl p-4 shadow-sm border border-[#e7ebf3] dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">view_quilt</span>
              <h3 className="text-lg font-bold text-[#0d121b] dark:text-white whitespace-nowrap">Select Layout</h3>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#4c669a] text-[18px]">search</span>
                <input className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border-[#e7ebf3] dark:border-slate-700 bg-background-light dark:bg-background-dark focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Search layouts..." type="text"/>
              </div>
              <div className="hidden sm:flex border border-[#e7ebf3] dark:border-slate-700 rounded-lg overflow-hidden bg-background-light dark:bg-background-dark p-0.5">
                <button className="p-1.5 rounded hover:bg-white dark:hover:bg-card-dark text-primary shadow-sm"><span className="material-symbols-outlined text-[20px]">grid_view</span></button>
                <button className="p-1.5 rounded hover:bg-white dark:hover:bg-card-dark text-[#4c669a] dark:text-gray-400"><span className="material-symbols-outlined text-[20px]">list</span></button>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-24 lg:pb-0">
            {/* Card 1: Default (Selected) */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-primary bg-background-light dark:bg-background-dark overflow-hidden shadow-lg shadow-primary/10 transition-transform group-hover:-translate-y-1">
                {/* Selection Check */}
                <div className="absolute top-3 right-3 z-10 size-6 bg-primary rounded-full flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>
                </div>
                {/* Preview Skeleton */}
                <div className="h-full w-full p-3 flex gap-2">
                  <div className="w-1/4 h-full bg-slate-200 dark:bg-slate-700 rounded-md opacity-70"></div>
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded-md"></div>
                    <div className="flex-1 w-full bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                  </div>
                </div>
              </div>
              <div className="px-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-[#0d121b] dark:text-white">Sidebar + Content</h4>
                  <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">Default</span>
                </div>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Standard admin page with left navigation.</p>
              </div>
            </div>

            {/* Card 2: Full Width */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-transparent hover:border-primary/50 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                <div className="h-full w-full p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark">
                  <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded-md"></div>
                  <div className="flex-1 w-full bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="px-1">
                <h4 className="font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">Full Width</h4>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Ideal for landing pages or complex tables.</p>
              </div>
            </div>

            {/* Card 3: Dashboard Grid */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-transparent hover:border-primary/50 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                <div className="h-full w-full p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark">
                  <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded-md mb-1"></div>
                  <div className="grid grid-cols-2 gap-2 flex-1">
                    <div className="bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm h-full"></div>
                    <div className="bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm h-full"></div>
                    <div className="bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm h-full col-span-2"></div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="px-1">
                <h4 className="font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">Dashboard Grid</h4>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Data-heavy layout with widget slots.</p>
              </div>
            </div>

            {/* Card 4: Blank */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-transparent hover:border-primary/50 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                <div className="h-full w-full p-3 flex items-center justify-center bg-background-light dark:bg-background-dark">
                  <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600">check_box_outline_blank</span>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="px-1">
                <h4 className="font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">Blank Canvas</h4>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Start from scratch with zero formatting.</p>
              </div>
            </div>

            {/* Card 5: Split View */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-transparent hover:border-primary/50 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                <div className="h-full w-full p-3 flex gap-2 bg-background-light dark:bg-background-dark">
                  <div className="w-1/2 h-full bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                  <div className="w-1/2 h-full bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm"></div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="px-1">
                <h4 className="font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">Split View</h4>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Two equal columns for comparative content.</p>
              </div>
            </div>

            {/* Card 6: Marketing Header */}
            <div className="group relative cursor-pointer flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-xl border-2 border-transparent hover:border-primary/50 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                <div className="h-full w-full p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark">
                  <div className="h-1/3 w-full bg-slate-300 dark:bg-slate-600 rounded-md"></div>
                  <div className="flex-1 w-full bg-white dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700 shadow-sm flex items-center justify-center gap-1 p-2">
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                    <div className="w-2/3 h-2 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="px-1">
                <h4 className="font-bold text-[#0d121b] dark:text-white group-hover:text-primary transition-colors">Hero Header</h4>
                <p className="text-sm text-[#4c669a] dark:text-gray-400 mt-1">Large banner area for visual impact.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 z-40 bg-white dark:bg-card-dark border-t border-[#e7ebf3] dark:border-slate-800 py-4 px-6 lg:px-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex items-center justify-end gap-4 -mx-4 sm:-mx-6 lg:-mx-8">
        <button className="px-6 py-2.5 rounded-lg text-[#4c669a] dark:text-gray-400 font-medium hover:bg-background-light dark:hover:bg-slate-800 transition-colors">Cancel</button>
        <button className="px-6 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary-hover shadow-lg shadow-primary/30 transition-all flex items-center gap-2">
          <span>Next: Add Blocks</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default NewPageWizard;
