import { motion } from 'framer-motion';

const Dashboard = () => {
  return (
    <div className="p-8">
      {/* Metric Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8"
      >
        {/* Clients */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm transition-all hover:shadow-md group">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 p-2 text-primary">
              <span className="material-symbols-outlined text-2xl">groups</span>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              12%
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Clients</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">124</h3>
          </div>
          <div className="absolute bottom-0 left-0 h-1 w-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full w-[12%] bg-primary"></div>
          </div>
        </div>

        {/* Websites */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-indigo-50 dark:bg-indigo-900/20 p-2 text-indigo-600 dark:text-indigo-400">
              <span className="material-symbols-outlined text-2xl">language</span>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              5%
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Websites</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">892</h3>
          </div>
        </div>

        {/* Pages */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-purple-50 dark:bg-purple-900/20 p-2 text-purple-600 dark:text-purple-400">
              <span className="material-symbols-outlined text-2xl">description</span>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              22%
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Pages</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">14.5k</h3>
          </div>
        </div>

        {/* Blocks */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-orange-50 dark:bg-orange-900/20 p-2 text-orange-600 dark:text-orange-400">
              <span className="material-symbols-outlined text-2xl">widgets</span>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              8%
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Blocks</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">42k</h3>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Website Growth</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Platform adoption over last 6 months</p>
            </div>
            <button className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span>Last 6 Months</span>
              <span className="material-symbols-outlined text-base">expand_more</span>
            </button>
          </div>
          <div className="relative h-64 w-full">
            {/* SVG Chart */}
            <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 200">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#135bec" stopOpacity="0.2"></stop>
                  <stop offset="100%" stopColor="#135bec" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line className="text-slate-400" stroke="currentColor" strokeOpacity="0.1" x1="0" x2="800" y1="199" y2="199"></line>
              <line className="text-slate-400" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.05" x1="0" x2="800" y1="150" y2="150"></line>
              <line className="text-slate-400" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.05" x1="0" x2="800" y1="100" y2="100"></line>
              <line className="text-slate-400" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.05" x1="0" x2="800" y1="50" y2="50"></line>
              {/* Area */}
              <path d="M0,150 C100,150 150,120 200,100 C250,80 300,110 400,90 C500,70 550,40 650,50 C750,60 800,20 800,20 V200 H0 Z" fill="url(#chartGradient)"></path>
              {/* Line */}
              <path d="M0,150 C100,150 150,120 200,100 C250,80 300,110 400,90 C500,70 550,40 650,50 C750,60 800,20 800,20" fill="none" stroke="#135bec" strokeLinecap="round" strokeWidth="3"></path>
              {/* Points */}
              <circle className="fill-white stroke-primary" cx="200" cy="100" r="4" strokeWidth="2"></circle>
              <circle className="fill-white stroke-primary" cx="400" cy="90" r="4" strokeWidth="2"></circle>
              <circle className="fill-white stroke-primary" cx="650" cy="50" r="4" strokeWidth="2"></circle>
            </svg>
          </div>
          <div className="mt-4 flex justify-between px-2 text-xs font-medium text-slate-400">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.3 }}
           className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] shadow-sm flex flex-col h-full"
        >
          <div className="border-b border-slate-100 dark:border-slate-800 p-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {/* Activity Item 1 */}
            <div className="group flex items-start gap-3 rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-default">
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                <img alt="User avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZeP-C_MTfEo37bFDWISOrfoRtCYa4uUOJzBKzfxYV5_j1Byj6bTxRPBDS1eKjth88U6GTuI6_FxnUMezoWEs-kIQOQyT4Qk_geU2GgEyXTm1WQzmLHNQCs21OWmAAMuM45TlWYu_XcrObALr7SCnwDjxOsDjSeK9s63XOzcMj3mVJ_D3YHz8XrCNfBORbKnwRFrxcZvw7-k8LDZIa7EaL87I6GbRQMSJ6T4SfvJ4pxPst1usgNjDkyHT9BXvnrDXUSsECns-2fdo"/>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-semibold">Sarah Jenkins</span> published 'Pricing Page' on <span className="text-primary font-medium">Acme Corp</span>
                </p>
                <span className="text-xs text-slate-400 mt-1">2 hours ago</span>
              </div>
            </div>
            {/* Activity Item 2 */}
            <div className="group flex items-start gap-3 rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-default">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <span className="text-xs font-bold">JD</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-semibold">John Doe</span> created a new client <span className="text-primary font-medium">Stark Industries</span>
                </p>
                <span className="text-xs text-slate-400 mt-1">4 hours ago</span>
              </div>
            </div>
            {/* Activity Item 3 */}
            <div className="group flex items-start gap-3 rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-default">
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                <img alt="User avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwAXvPLMnVvDNnuJgkKutgmUKAonu1JDzIb9w6K9ZNlZo4K7HK2KNI-EwELFKCmtmsFKx1nK9JitUl_PVQNYyObEpcWAlWV9hkgWfE0-vkJAYZ54XPBUqg8eu2XQ0hDT4WQoR_Zx6CLbHGaAhLlszbqFq5nDqrWA_BHGvxVIMvbnQj21c1s4Q4HvzPiPsMKf2EJez8Lhq464rgfNaTmQiA1LKOdKxzLqceevCbJVd2ViNatb6AkjxyuwBkyoZEJ7nO6D4BEeUJ8Ds"/>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-semibold">Mike Ross</span> updated global layout settings
                </p>
                <span className="text-xs text-slate-400 mt-1">5 hours ago</span>
              </div>
            </div>
             {/* Activity Item 4 */}
             <div className="group flex items-start gap-3 rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-default">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <span className="text-xs font-bold">AL</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-semibold">Ada Lovelace</span> imported 14 blocks to <span className="text-primary font-medium">Cyberdyne Systems</span>
                </p>
                <span className="text-xs text-slate-400 mt-1">Yesterday</span>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 dark:border-slate-800 p-3">
            <button className="w-full text-center text-sm font-medium text-primary hover:text-blue-700 transition-colors py-2">View All Activity</button>
          </div>
        </motion.div>
      </div>

      {/* Secondary Section: Quick Links or System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151c2b] p-6 shadow-sm"
      >
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">System Health</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-green-50 dark:bg-green-900/20 px-4 py-2 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30">
            <span className="material-symbols-outlined text-lg">check_circle</span>
            <span className="text-sm font-medium">API: Operational</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-green-50 dark:bg-green-900/20 px-4 py-2 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30">
            <span className="material-symbols-outlined text-lg">check_circle</span>
            <span className="text-sm font-medium">CDN: Operational</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 text-yellow-700 dark:text-yellow-400 border border-yellow-100 dark:border-yellow-900/30">
            <span className="material-symbols-outlined text-lg">warning</span>
            <span className="text-sm font-medium">Database: Maintenance Scheduled (Sunday 2AM)</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
