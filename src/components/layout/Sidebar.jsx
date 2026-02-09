import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151c2b] transition-all duration-300 h-screen sticky top-0 shrink-0">
      <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-100 dark:border-slate-800/50">
        <div className="flex items-center justify-center rounded-lg bg-primary/10 p-2">
          <span className="material-symbols-outlined text-primary text-2xl">admin_panel_settings</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-sm font-bold leading-tight text-slate-900 dark:text-white">Super Admin</h1>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Enterprise Portal</span>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
        <div className="flex flex-col gap-1">
          <NavLink to="/" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${isActive ? 'bg-primary text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'}`}>
            <span className="material-symbols-outlined text-xl">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </NavLink>

          <div className="my-2 px-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Management</p>
          </div>

          <NavLink to="/clients" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${isActive ? 'bg-primary text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'}`}>
             <span className="material-symbols-outlined text-xl">groups</span>
             <span className="text-sm font-medium">Clients</span>
          </NavLink>

          <NavLink to="/websites" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${isActive ? 'bg-primary text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'}`}>
             <span className="material-symbols-outlined text-xl">language</span>
             <span className="text-sm font-medium">Websites</span>
          </NavLink>

          <div className="relative ml-5 flex flex-col gap-1 border-l border-slate-200 dark:border-slate-700 pl-3">
            <NavLink to="/layouts" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive ? 'text-primary font-medium' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">view_quilt</span>
              <span className="text-sm font-medium">Layouts</span>
            </NavLink>
            <NavLink to="/blocks" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive ? 'text-primary font-medium' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">widgets</span>
              <span className="text-sm font-medium">Blocks</span>
            </NavLink>
            <NavLink to="/page-builder" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive ? 'text-primary font-medium' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">description</span>
              <span className="text-sm font-medium">Page Builder</span>
            </NavLink>
             <NavLink to="/new-page" className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive ? 'text-primary font-medium' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span className="text-sm font-medium">New Page</span>
            </NavLink>
          </div>
        </div>
      </nav>

      <div className="border-t border-slate-100 dark:border-slate-800/50 p-4">
         <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-xl">add</span>
            <span>New Client</span>
         </button>
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800/50 p-4">
        <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
          <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
             <img alt="Admin user profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs2rROwIMd2X6QCCxqyDeJ3DdEsqIVsIz-y5h6DRJ_5j-inp63eCrIG8QRRTrMK-FGt3Pp0h1Ba_JRg3Db296EjJPT-h0JqEWukl1o8sJzMWF9ZrAuobDdJQDtJA8CDMAVq3ZqfzfcUm6rzE-HsDnzd9jmsgTU-ntVJwdYG_rMxQHt4kobZdIfsO2iazxFrX9Z0uyKZv-q7nrjH3ApG6C0_ZVN94KIxPI1jt3yo72g630dg4F4Is5VCT9QlZzGrMLCCky6Xc8C81Y"/>
          </div>
          <div className="flex flex-1 flex-col overflow-hidden">
            <p className="truncate text-sm font-medium text-slate-900 dark:text-white">Alex Morgan</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">alex@enterprise.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
