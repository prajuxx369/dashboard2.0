import { motion } from 'framer-motion';

const WebsiteMaster = () => {
  return (
    <div className="flex-1 flex flex-col max-w-[1440px] mx-auto w-full px-6 lg:px-10 py-8">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-2 mb-6">
        <a className="text-[#4c669a] dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal flex items-center gap-1" href="#">
          <span className="material-symbols-outlined text-[16px]">dashboard</span>
          Dashboard
        </a>
        <span className="material-symbols-outlined text-[#4c669a] dark:text-gray-500 text-[16px]">chevron_right</span>
        <span className="text-[#0d121b] dark:text-white text-sm font-semibold leading-normal">Website Master</span>
      </nav>

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-[#0d121b] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Website Master</h1>
          <p className="text-[#4c669a] dark:text-gray-400 text-base font-normal max-w-2xl">
            Manage all client websites, layouts, and domain configurations from a centralized control panel.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button className="flex items-center justify-center gap-2 h-11 px-6 bg-primary hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span className="font-bold text-sm tracking-wide">Add Website</span>
          </button>
        </div>
      </motion.div>

      {/* Filters & Toolbar */}
      <div className="bg-surface-light dark:bg-card-dark p-4 rounded-xl border border-[#e7ebf3] dark:border-gray-800 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-gray-400">search</span>
          </div>
          <input className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg leading-5 bg-[#f3f4f6] dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm" placeholder="Search by name, domain, or ID..." type="text"/>
        </div>
        {/* Filter Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#f3f4f6] dark:bg-gray-800 rounded-lg whitespace-nowrap">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status:</span>
            <select className="bg-transparent border-none text-sm font-medium text-gray-900 dark:text-white focus:ring-0 p-0 pr-6 cursor-pointer">
              <option>All Statuses</option>
              <option>Live</option>
              <option>Draft</option>
              <option>Maintenance</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-[#f3f4f6] dark:bg-gray-800 rounded-lg whitespace-nowrap">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Theme:</span>
            <select className="bg-transparent border-none text-sm font-medium text-gray-900 dark:text-white focus:ring-0 p-0 pr-6 cursor-pointer">
              <option>All Types</option>
              <option>Premium</option>
              <option>Classic</option>
            </select>
          </div>
          <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 mx-1 hidden md:block"></div>
          <div className="flex bg-[#f3f4f6] dark:bg-gray-800 rounded-lg p-1">
            <button className="p-1.5 rounded bg-white dark:bg-gray-700 shadow-sm text-primary">
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
            </button>
            <button className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors">
              <span className="material-symbols-outlined text-[20px]">view_list</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Content */}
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
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {/* Card 1 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-surface-light dark:bg-card-dark border border-[#e7ebf3] dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
          <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <span className="px-2.5 py-1 rounded-md bg-green-500/90 text-white text-xs font-bold shadow-sm backdrop-blur-sm">Live</span>
            </div>
            <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-sm hover:text-primary transition-colors text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-[20px]">more_horiz</span>
              </button>
            </div>
            <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCG3_yfn9iQUjB2EV-tddgPmwvzeQ2NO1gQjWyBsIS9fSEDD5g9dfSKA8LnmTHLyMJ1qyr-O-23bKjD83ABzT5eIx4yiuv9VhzHnoAJp3el7Wglg-qwtnTC5ubt7PmYnGsCBRDkcCDwxzfWPlOnf7QUfnO9_cEdsxEgixpm084h_6MALU6hnBHqVp5sEdmMbOKMQGwV1PE0MG2ZiBHJ0hjIO4HcY7GQ1mMTGAj-MrcD2n_TqRQ8AHQs365Ee0BpKLSjsf2v2LLZVWs')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Bean &amp; Brew Co.</h3>
                <a className="text-[#4c669a] dark:text-gray-400 text-sm hover:underline hover:text-primary mt-1 inline-flex items-center gap-1" href="#">
                  beanandbrew.com
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-[#eef2ff] dark:bg-blue-900/30 text-primary dark:text-blue-300 text-xs font-semibold border border-blue-100 dark:border-blue-800">E-commerce</span>
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Retail</span>
            </div>
            <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-yellow-500 text-[16px] fill-current">star</span>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Premium Theme</span>
              </div>
              <span className="text-xs text-gray-400">Updated 2h ago</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-surface-light dark:bg-card-dark border border-[#e7ebf3] dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
          <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <span className="px-2.5 py-1 rounded-md bg-green-500/90 text-white text-xs font-bold shadow-sm backdrop-blur-sm">Live</span>
            </div>
            <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-sm hover:text-primary transition-colors text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-[20px]">more_horiz</span>
              </button>
            </div>
            <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdidalGqzhPT7rhkKJKBc0qmmDFd2He4qYYVGDzU5FEW21VCxglFnJA4gPUueJiPmTmuC-EJMhGre_ZcU3-AkGDL8WzAxv6H7kfaFiMx4DjAgBrIQM7JJoVDU-H_x8FMG0XcpXXNqwEe-WWFrkHuCgVlLIYuLoEZn5QIJBZJLBl9Bx7ffMBpDb92NOiNCssvq3DSEvJfrDkOqi2UctglDdt7bS6VdW2B_-EP3qVPfOgCCBUTT5iJ3o7eq3wiFXQll20AX9QyzVkk8')" }}></div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Alex Dev Portfolio</h3>
                <a className="text-[#4c669a] dark:text-gray-400 text-sm hover:underline hover:text-primary mt-1 inline-flex items-center gap-1" href="#">
                  alexdev.io
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Portfolio</span>
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Personal</span>
            </div>
            <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-gray-400 text-[16px]">web</span>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Classic Theme</span>
              </div>
              <span className="text-xs text-gray-400">Updated 1d ago</span>
            </div>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-surface-light dark:bg-card-dark border border-[#e7ebf3] dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
          <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <span className="px-2.5 py-1 rounded-md bg-yellow-500/90 text-white text-xs font-bold shadow-sm backdrop-blur-sm">Maintenance</span>
            </div>
            <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-sm hover:text-primary transition-colors text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-[20px]">more_horiz</span>
              </button>
            </div>
            <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvwL8buFLRk_vmI8bHs_U60UTD-V_cpAxvWHxoPQoXY3Ntoq8WurPMffRXv9GhcyDfCtbZG7pKiHOXYASKCyalzG563YtknxVPEncWGIN01qvqVrcu99myIXMIflcNgYJOlpUx7Sf6fqO5USQhNISy-t8wQ-YpLtmeO5zVx4q8bgI1nFEKuOqP5r_faw5e3p9Lp0-sWgFqYo78DRFymwKt6x8lkyAi2uLJ1p8H66J9y12xan31_nKaPeN-gihti6FAXoy5_JmM268')" }}></div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Nexus Corp</h3>
                <a className="text-[#4c669a] dark:text-gray-400 text-sm hover:underline hover:text-primary mt-1 inline-flex items-center gap-1" href="#">
                  nexus-global.com
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Corporate</span>
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Enterprise</span>
            </div>
            <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-yellow-500 text-[16px] fill-current">star</span>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Premium Theme</span>
              </div>
              <span className="text-xs text-gray-400">Updated 4h ago</span>
            </div>
          </div>
        </motion.div>

        {/* Card 4 */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-surface-light dark:bg-card-dark border border-[#e7ebf3] dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
          <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <span className="px-2.5 py-1 rounded-md bg-gray-500/90 text-white text-xs font-bold shadow-sm backdrop-blur-sm">Draft</span>
            </div>
            <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-lg shadow-sm hover:text-primary transition-colors text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-[20px]">more_horiz</span>
              </button>
            </div>
            <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500 grayscale opacity-80" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA_fF3EBLG4BkbDzICGrfd9vMlR0py3UrA-6KqbfdYHLgL18LFPlDLRa5tFou-uw0GdF8HhyfRm2RRDPnCTq76otAsVQwL8udkENi04wTV69Dp1Oh283otIzbW3UPY4MiHq1cI7OUM_7zSr-rVPNPowPxCABZY6WQrQKWcmSKzKAjKpLDk7-0zkH9ZrihjTZjoP9V77QL_oFwCNyA45EGVMj7YZjznz0ml7Mtd3ctuF8vq1goApZHqzfLFb002gvYDmq5Wkt4SrRtM')" }}></div>
          </div>
          <div className="p-5 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-[#0d121b] dark:text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">Tasty Bites Blog</h3>
                <a className="text-[#4c669a] dark:text-gray-400 text-sm hover:underline hover:text-primary mt-1 inline-flex items-center gap-1" href="#">
                  tastybites.net
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">Blog</span>
            </div>
            <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-gray-400 text-[16px]">web</span>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Classic Theme</span>
              </div>
              <span className="text-xs text-gray-400">Created 2d ago</span>
            </div>
          </div>
        </motion.div>

        {/* Add New Card Placeholder */}
        <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group flex flex-col items-center justify-center min-h-[350px] bg-white dark:bg-card-dark border-2 border-dashed border-[#d1d5db] dark:border-gray-700 rounded-xl hover:border-primary dark:hover:border-primary hover:bg-[#f9fafb] dark:hover:bg-gray-800 transition-all duration-300 cursor-pointer">
          <div className="size-16 rounded-full bg-[#f3f4f6] dark:bg-gray-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center mb-4 transition-colors">
            <span className="material-symbols-outlined text-gray-400 group-hover:text-primary text-[32px] transition-colors">add</span>
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Create New Website</span>
          <span className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-[200px]">Launch a new project from a template or scratch.</span>
        </motion.button>
      </motion.div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-[#e7ebf3] dark:border-gray-800 mt-12 pt-6">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing <span className="font-medium text-gray-900 dark:text-white">1</span> to <span className="font-medium text-gray-900 dark:text-white">4</span> of <span className="font-medium text-gray-900 dark:text-white">48</span> results
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-card-dark hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed">
            Previous
          </button>
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-card-dark hover:bg-gray-50 dark:hover:bg-gray-800">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default WebsiteMaster;
