import { motion } from 'framer-motion';

const BlockLibrary = () => {
  return (
    <div className="flex-1 px-4 sm:px-8 py-6 max-w-[1400px] mx-auto w-full">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 mb-4">
        <a className="text-[#4c669a] dark:text-gray-400 text-sm font-medium leading-normal hover:underline" href="#">Library</a>
        <span className="text-[#4c669a] dark:text-gray-500 text-sm font-medium leading-normal">/</span>
        <span className="text-[#0d121b] dark:text-white text-sm font-semibold leading-normal">Blocks</span>
      </div>

      {/* Page Header & Actions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="text-[#0d121b] dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Block Library Registry</h1>
          <p className="text-[#4c669a] dark:text-gray-400 text-base font-normal leading-normal">Manage the centralized registry of UI components. Configure metadata, mapping IDs, and preview layouts.</p>
        </div>
        <button className="flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all hover:scale-[1.02]">
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          <span className="truncate">Register New Block</span>
        </button>
      </motion.div>

      {/* Toolbar: Search & Filters */}
      <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#e7ebf3] dark:border-gray-800 p-4 mb-8 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <label className="flex flex-col w-full lg:w-96 relative group">
            <div className="flex w-full items-center rounded-lg h-10 bg-background-light dark:bg-gray-800 border border-transparent focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <div className="text-[#4c669a] dark:text-gray-400 flex items-center justify-center pl-3">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="w-full bg-transparent border-none text-[#0d121b] dark:text-white placeholder:text-[#4c669a] dark:placeholder:text-gray-500 px-3 py-2 text-sm focus:ring-0" placeholder="Search blocks by name, ID, or tag..."/>
              <div className="pr-2 text-[#4c669a] dark:text-gray-500 text-xs border-gray-300 dark:border-gray-600 border rounded px-1.5 py-0.5 hidden sm:block">⌘K</div>
            </div>
          </label>
          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
            <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#0d121b] text-white px-4 text-sm font-medium transition-colors">
              <span>All</span>
            </button>
            <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-background-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#4c669a] dark:text-gray-300 px-4 text-sm font-medium border border-[#e7ebf3] dark:border-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[18px]">web_asset</span>
              <span>Hero</span>
            </button>
            <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-background-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#4c669a] dark:text-gray-300 px-4 text-sm font-medium border border-[#e7ebf3] dark:border-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
              <span>Features</span>
            </button>
            <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-background-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#4c669a] dark:text-gray-300 px-4 text-sm font-medium border border-[#e7ebf3] dark:border-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[18px]">article</span>
              <span>Content</span>
            </button>
             <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-background-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#4c669a] dark:text-gray-300 px-4 text-sm font-medium border border-[#e7ebf3] dark:border-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[18px]">assignment</span>
              <span>Forms</span>
            </button>
             <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-background-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-[#4c669a] dark:text-gray-300 px-4 text-sm font-medium border border-[#e7ebf3] dark:border-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              <span>Footers</span>
            </button>
          </div>
          {/* Secondary Actions */}
          <div className="flex gap-2 shrink-0">
            <button className="p-2 text-[#4c669a] dark:text-gray-400 hover:text-primary dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-xl">filter_list</span>
            </button>
            <button className="p-2 text-[#4c669a] dark:text-gray-400 hover:text-primary dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-xl">sort</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <motion.div
         initial="hidden"
         animate="visible"
         variants={{
           hidden: { opacity: 0 },
           visible: {
             opacity: 1,
             transition: {
               staggerChildren: 0.1
             }
           }
         }}
         className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {/* Card 1 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-white dark:bg-[#1a202c] rounded-xl border border-[#e7ebf3] dark:border-gray-800 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
          <div className="relative aspect-video bg-gray-100 dark:bg-gray-900 overflow-hidden border-b border-[#e7ebf3] dark:border-gray-800">
            <img alt="Hero Split Left Layout Preview" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQW48nK7jJMoJkJ08YcnL5xObWc_qfuf9pOQ2uDa_aB1EO_jKtS4Hk82SAoDzFb37xcWOPTH3sUI-Eb4XVWsROl5UzhCTaNGR2TapGEUm8WkJc-TsDhJ-mzPqyyYTaei88osSc157jQ5Nmua76EQai31iS-7rVFG7Z8NGIO5F6jrUMh-qRnS34wlEl8wqVwGb8JsNHQHvo_LICZXLvvvBkArtEYIdo9SOhto4lYmWHF4nR1U440OGe-3DvEh5P250Iezf9Xx9sWUs"/>
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Active</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-base leading-tight">Hero Split Left</h3>
                <p className="font-mono text-xs text-[#4c669a] dark:text-gray-400 mt-1 bg-gray-50 dark:bg-gray-800 inline-block px-1.5 py-0.5 rounded">&lt;HeroSplitL /&gt;</p>
              </div>
              <button className="text-[#4c669a] dark:text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-3">
              <span className="inline-flex items-center rounded bg-blue-50 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-700/10 dark:ring-blue-500/30">Variant A</span>
              <span className="inline-flex items-center rounded bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 ring-1 ring-inset ring-gray-500/10 dark:ring-gray-600/30">Responsive</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-white dark:bg-[#1a202c] rounded-xl border border-[#e7ebf3] dark:border-gray-800 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
          <div className="relative aspect-video bg-gray-100 dark:bg-gray-900 overflow-hidden border-b border-[#e7ebf3] dark:border-gray-800">
            <img alt="Pricing Three Tier Layout Preview" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmsWoF9LNRCD_4SSHCCmmKYunbPVUWF0-JKasZwpipnES8CHLl6sf6ICoLkHg6xOHHrdoW8b3c4iB7ZTLDUuATuigHzvZYuOh2oSuJQTSJu_2edKSBTQm50c7YUXHOuWDrdPNGWrT9t1FwC3Qp3MCgPGVJy0nGQzXiEsHzYP2GNCC-YjjOGNrpQ1DLJ6jpAVQC9Yem6jaj3qGxJPEP_2V0Smf7h6yqZ0NBENJUl0Zlkkr35w3BSIs4u11UcouzvMHAo5pXlf4s7NA"/>
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Active</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-base leading-tight">Pricing Three Tier</h3>
                <p className="font-mono text-xs text-[#4c669a] dark:text-gray-400 mt-1 bg-gray-50 dark:bg-gray-800 inline-block px-1.5 py-0.5 rounded">&lt;PriceTier3 /&gt;</p>
              </div>
              <button className="text-[#4c669a] dark:text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-3">
              <span className="inline-flex items-center rounded bg-purple-50 dark:bg-purple-900/30 px-2 py-1 text-xs font-medium text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-purple-700/10 dark:ring-purple-500/30">Conversion</span>
              <span className="inline-flex items-center rounded bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 ring-1 ring-inset ring-gray-500/10 dark:ring-gray-600/30">Cards</span>
            </div>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-white dark:bg-[#1a202c] rounded-xl border border-[#e7ebf3] dark:border-gray-800 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
          <div className="relative aspect-video bg-gray-100 dark:bg-gray-900 overflow-hidden border-b border-[#e7ebf3] dark:border-gray-800">
            <img alt="Contact Simple Layout Preview" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPITedcC5vscgHSqmhpKEaBprkqYcvAjmjGncBQ_MPUDquVkoWP-ME-LZpPA0OmA57afrD-PoAsIf4J48iRrakpewBlvz1RAVtzPYdYlkZ9qcgxoEEaqM0S1rCdMuRlVxTcaT3eIls-sw_4mGjJSupZBida18jG_OtR6kO91VJE3kPphsl39fLdkOse8luakRvG7Hd-hJqtf5saAqX5Loz6wSPtjjmUcQqI4G_k6YRRj6R0ysmTXmTf9Ux0nFI3gMNcf7iHNE6ELc"/>
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20">Draft</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-base leading-tight">Contact Simple</h3>
                <p className="font-mono text-xs text-[#4c669a] dark:text-gray-400 mt-1 bg-gray-50 dark:bg-gray-800 inline-block px-1.5 py-0.5 rounded">&lt;ContactSimple /&gt;</p>
              </div>
              <button className="text-[#4c669a] dark:text-gray-400 hover:text-[#0d121b] dark:hover:text-white p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-3">
              <span className="inline-flex items-center rounded bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 ring-1 ring-inset ring-gray-500/10 dark:ring-gray-600/30">Form</span>
              <span className="inline-flex items-center rounded bg-gray-50 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 ring-1 ring-inset ring-gray-500/10 dark:ring-gray-600/30">Validation</span>
            </div>
          </div>
        </motion.div>

        {/* Add New Placeholder Card */}
        <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-transparent rounded-xl border-2 border-dashed border-[#e7ebf3] dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 flex flex-col items-center justify-center p-8 min-h-[300px] text-center cursor-pointer">
          <div className="size-14 rounded-full bg-[#f6f6f8] dark:bg-gray-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[#4c669a] dark:text-gray-400 text-3xl">add</span>
          </div>
          <h3 className="text-[#0d121b] dark:text-white font-bold text-lg mb-1">Register New Block</h3>
          <p className="text-[#4c669a] dark:text-gray-400 text-sm max-w-[200px]">Add a new component to the library registry.</p>
        </motion.button>
      </motion.div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between border-t border-[#e7ebf3] dark:border-gray-800 pt-6">
        <p className="text-sm text-[#4c669a] dark:text-gray-400">
            Showing <span className="font-medium text-[#0d121b] dark:text-white">1</span> to <span className="font-medium text-[#0d121b] dark:text-white">6</span> of <span className="font-medium text-[#0d121b] dark:text-white">42</span> results
        </p>
        <div className="flex gap-2">
            <button className="relative inline-flex items-center rounded-md bg-white dark:bg-[#1a202c] px-3 py-2 text-sm font-semibold text-[#0d121b] dark:text-white ring-1 ring-inset ring-[#e7ebf3] dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 focus-visible:outline-offset-0 disabled:opacity-50" disabled>Previous</button>
            <button className="relative inline-flex items-center rounded-md bg-white dark:bg-[#1a202c] px-3 py-2 text-sm font-semibold text-[#0d121b] dark:text-white ring-1 ring-inset ring-[#e7ebf3] dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 focus-visible:outline-offset-0">Next</button>
        </div>
      </div>
    </div>
  );
};

export default BlockLibrary;
