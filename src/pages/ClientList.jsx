import { useState } from 'react';
import { motion } from 'framer-motion';

const ClientList = () => {
  const [clients, setClients] = useState([
    { id: '#CL-0042', name: 'Acme Corp', industry: 'Manufacturing', websites: 3, status: 'Active', color: 'blue', letter: 'A' },
    { id: '#CL-0089', name: 'TechStart Inc', industry: 'Technology', websites: 1, status: 'Active', color: 'purple', letter: 'T' },
    { id: '#CL-0012', name: 'Old Retailer Ltd.', industry: 'Retail', websites: 0, status: 'Inactive', color: 'orange', letter: 'O' },
    { id: '#CL-0156', name: 'Global Logistics', industry: 'Transportation', websites: 12, status: 'Active', color: 'emerald', letter: 'G' },
    { id: '#CL-0199', name: 'Nebula SaaS', industry: 'Software', websites: 5, status: 'Pending', color: 'indigo', letter: 'N' },
  ]);

  const addClient = () => {
    const newClient = {
        id: `#CL-${Math.floor(1000 + Math.random() * 9000)}`,
        name: `New Client ${clients.length + 1}`,
        industry: 'Technology',
        websites: 0,
        status: 'Pending',
        color: 'gray',
        letter: 'N'
    };
    setClients([newClient, ...clients]);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Header Area */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full px-8 py-6 flex flex-col gap-4"
      >
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <a className="hover:text-primary transition-colors" href="#">Home</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="font-medium text-slate-900 dark:text-white">Clients</span>
        </div>
        {/* Title & Primary Action */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Client Master List</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all registered client organizations and their statuses.</p>
          </div>
          <button
            onClick={addClient}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm shadow-primary/30 flex items-center gap-2 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-xl">add</span>
            Register Client
          </button>
        </div>
      </motion.header>

      {/* Main Content Container */}
      <div className="flex-1 px-8 pb-8 overflow-hidden">
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.4 }}
           className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-full flex flex-col"
        >
          {/* Filters Toolbar */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full max-w-md">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none material-symbols-outlined">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all" placeholder="Search clients by name, ID, or email..." type="text"/>
            </div>
            {/* Filter Actions */}
            <div className="flex items-center gap-3 ml-auto w-full sm:w-auto overflow-x-auto">
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Industry</span>
                <span className="material-symbols-outlined text-slate-400 text-lg group-hover:text-slate-600 dark:group-hover:text-slate-300">expand_more</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</span>
                <span className="material-symbols-outlined text-slate-400 text-lg group-hover:text-slate-600 dark:group-hover:text-slate-300">expand_more</span>
              </div>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
              <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors" title="Export Data">
                <span className="material-symbols-outlined">download</span>
              </button>
            </div>
          </div>

          {/* Data Table */}
          <div className="flex-1 overflow-auto custom-scrollbar relative">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Client Name</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Industry</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 text-center">Websites</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {/* Rows */}
                {clients.map((client, index) => (
                  <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`size-10 rounded-lg bg-gradient-to-br from-${client.color}-100 to-${client.color}-200 dark:from-${client.color}-900 dark:to-${client.color}-800 flex items-center justify-center text-${client.color}-600 dark:text-${client.color}-200 font-bold text-lg shrink-0`}>
                            {client.letter}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">{client.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">ID: {client.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {client.industry}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300 text-center">
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs">
                           {client.websites}
                        </span>
                    </td>
                    <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                            client.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900' :
                            client.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-900' :
                            'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
                        }`}>
                            <span className={`size-1.5 rounded-full ${
                                client.status === 'Active' ? 'bg-green-500' :
                                client.status === 'Pending' ? 'bg-amber-500' :
                                'bg-slate-400'
                            }`}></span>
                            {client.status}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="View Details">
                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="Edit">
                                <span className="material-symbols-outlined text-[20px]">edit</span>
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors" title="Delete">
                                <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="text-sm text-slate-500 dark:text-slate-400">
                Showing <span className="font-medium text-slate-900 dark:text-white">1</span> to <span className="font-medium text-slate-900 dark:text-white">{clients.length}</span> of <span className="font-medium text-slate-900 dark:text-white">50</span> clients
            </div>
            <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors" disabled>
                    Previous
                </button>
                <button className="px-3 py-1.5 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors">
                    Next
                </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ClientList;
