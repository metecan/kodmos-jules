import React from "react";
import Link from "next/link";

export default function ProjectLogs() {
  return (
    <>
      <div className="relative flex h-auto min-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-800 px-6 py-3 bg-background-dark">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4 text-primary">
                <div className="size-6 flex items-center justify-center">
                  <span className="material-symbols-outlined">layers</span>
                </div>
                <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">
                  CloudDeploy
                </h2>
              </div>
              <nav className="flex items-center gap-6">
                <a
                  className="text-slate-400 hover:text-slate-100 text-sm font-medium leading-normal transition-colors"
                  href="#"
                >
                  Projects
                </a>
                <a
                  className="text-slate-400 hover:text-slate-100 text-sm font-medium leading-normal transition-colors"
                  href="#"
                >
                  Deployments
                </a>
                <a
                  className="text-slate-400 hover:text-slate-100 text-sm font-medium leading-normal transition-colors"
                  href="#"
                >
                  Team
                </a>
                <a
                  className="text-slate-400 hover:text-slate-100 text-sm font-medium leading-normal transition-colors"
                  href="#"
                >
                  Billing
                </a>
              </nav>
            </div>
            <div className="flex flex-1 justify-end gap-4">
              <label className="flex flex-col min-w-40 h-9 max-w-64">
                <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 flex items-center justify-center pl-3">
                    <span className="material-symbols-outlined text-sm">
                      search
                    </span>
                  </div>
                  <input
                    className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-slate-100 placeholder:text-slate-500 text-sm font-normal px-2"
                    placeholder="Search"
                    value=""
                  />
                </div>
              </label>
              <div className="flex gap-2">
                <button className="flex items-center justify-center rounded-lg h-9 w-9 bg-slate-900 border border-slate-800 text-slate-100 hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    notifications
                  </span>
                </button>
                <button className="flex items-center justify-center rounded-lg h-9 w-9 bg-slate-900 border border-slate-800 text-slate-100 hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    settings
                  </span>
                </button>
              </div>
              <div className="bg-primary/20 rounded-full size-9 flex items-center justify-center border border-primary/40">
                <span className="text-primary text-xs font-bold">JD</span>
              </div>
            </div>
          </header>
          <main className="flex-1 flex flex-col max-w-[1200px] mx-auto w-full px-6">
            <nav className="flex items-center gap-2 py-6 text-sm">
              <a
                className="text-slate-400 hover:text-slate-100 transition-colors"
                href="#"
              >
                User
              </a>
              <span className="text-slate-600">/</span>
              <span className="text-slate-100 font-medium">my-awesome-app</span>
            </nav>
            <div className="border-b border-slate-800 mb-6">
              <div className="flex gap-8">
                <a
                  className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-400 pb-4 px-1 hover:text-slate-100 transition-colors"
                  href="#"
                >
                  <span className="text-sm font-bold tracking-tight">
                    Project
                  </span>
                </a>
                <a
                  className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-400 pb-4 px-1 hover:text-slate-100 transition-colors"
                  href="#"
                >
                  <span className="text-sm font-bold tracking-tight">
                    Deployments
                  </span>
                </a>
                <a
                  className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-400 pb-4 px-1 hover:text-slate-100 transition-colors"
                  href="#"
                >
                  <span className="text-sm font-bold tracking-tight">
                    Analytics
                  </span>
                </a>
                <a
                  className="flex flex-col items-center justify-center border-b-2 border-primary text-slate-100 pb-4 px-1"
                  href="#"
                >
                  <span className="text-sm font-bold tracking-tight">Logs</span>
                </a>
                <a
                  className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-400 pb-4 px-1 hover:text-slate-100 transition-colors"
                  href="#"
                >
                  <span className="text-sm font-bold tracking-tight">
                    Settings
                  </span>
                </a>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4 mb-4 items-center justify-between">
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-4 text-slate-100 hover:bg-slate-800 transition-colors">
                  <span className="text-sm font-medium">Runtime</span>
                  <span className="material-symbols-outlined text-sm">
                    expand_more
                  </span>
                </button>
                <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-4 text-slate-100 hover:bg-slate-800 transition-colors">
                  <span className="text-sm font-medium">Build</span>
                  <span className="material-symbols-outlined text-sm">
                    expand_more
                  </span>
                </button>
                <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-4 text-slate-100 hover:bg-slate-800 transition-colors">
                  <span className="text-sm font-medium">Edge</span>
                  <span className="material-symbols-outlined text-sm">
                    expand_more
                  </span>
                </button>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <label className="flex flex-col grow md:min-w-64 h-9">
                  <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-900 border border-slate-800">
                    <div className="text-slate-500 flex items-center justify-center pl-3">
                      <span className="material-symbols-outlined text-sm">
                        filter_list
                      </span>
                    </div>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-slate-100 placeholder:text-slate-500 text-sm font-normal px-2"
                      placeholder="Search logs..."
                      value=""
                    />
                  </div>
                </label>
                <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-900 border border-slate-800 text-slate-100 hover:bg-slate-800 transition-colors gap-2">
                  <span className="material-symbols-outlined text-[18px]">
                    pause
                  </span>
                  <span className="text-sm font-medium">Pause</span>
                </button>
              </div>
            </div>
            <div className="relative flex-1 min-h-[500px] mb-8 bg-terminal-bg rounded-xl border border-slate-800 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between bg-slate-900/50 px-4 py-2 border-b border-slate-800">
                <div className="flex gap-1.5">
                  <div className="size-2.5 rounded-full bg-red-500/20 border border-red-500/40"></div>
                  <div className="size-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
                  <div className="size-2.5 rounded-full bg-green-500/20 border border-green-500/40"></div>
                </div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Real-time Stream
                </span>
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-[10px] font-mono text-green-500">
                    CONNECTED
                  </span>
                </div>
              </div>
              <div className="log-container flex-1 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed">
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:01.042
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Setting up runtime environment: Node.js 18.x...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:02.158
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Checking for lock file...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:03.901
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Installing dependencies (npm install)...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:15.223
                  </span>
                  <span className="text-yellow-500 font-bold shrink-0 w-12">
                    WARN
                  </span>
                  <span className="text-slate-300">
                    DeprecationWarning: "punycode" module is deprecated. Please
                    use a userland alternative.
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:18.004
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Building project for production...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:24.412
                  </span>
                  <span className="text-red-500 font-bold shrink-0 w-12">
                    ERROR
                  </span>
                  <span className="text-red-400">
                    Failed to compile: Error: Module not found: Error: Can't
                    resolve './components/Navbar' in '/app/src'
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:25.109
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Retrying build attempt (1/3)...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:30.887
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Edge network cache purged successfully.
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:32.441
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Deploying to region: us-east-1 (N. Virginia)...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:35.912
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Routing traffic to blue environment...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:22:36.002
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Deployment successful. Application reachable at
                    https://my-awesome-app.deploy.io
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:23:01.442
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Incoming request: GET / - 200 OK (45ms)
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:23:02.112
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Incoming request: GET /api/v1/user - 200 OK (12ms)
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:23:15.558
                  </span>
                  <span className="text-red-500 font-bold shrink-0 w-12">
                    ERROR
                  </span>
                  <span className="text-red-400">
                    Database connection timeout: pool exhausted after 30000ms.
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:23:15.560
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Attempting database reconnection...
                  </span>
                </div>
                <div className="flex gap-4 py-0.5 group hover:bg-slate-800/30">
                  <span className="text-slate-600 shrink-0">
                    2023-11-24 14:23:20.101
                  </span>
                  <span className="text-primary font-bold shrink-0 w-12">
                    INFO
                  </span>
                  <span className="text-slate-300">
                    Database connection re-established.
                  </span>
                </div>
              </div>
              <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                <button className="flex items-center justify-center rounded-full h-10 px-4 bg-primary text-slate-100 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all gap-2 group">
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-y-0.5 transition-transform">
                    arrow_downward
                  </span>
                  <span className="text-sm font-bold">Scroll to bottom</span>
                </button>
              </div>
            </div>
            <footer className="flex items-center justify-between pb-10 text-slate-500 text-xs font-medium">
              <div className="flex gap-6">
                <p>© 2023 CloudDeploy Inc.</p>
                <a className="hover:text-slate-300 transition-colors" href="#">
                  Documentation
                </a>
                <a className="hover:text-slate-300 transition-colors" href="#">
                  Support
                </a>
                <a className="hover:text-slate-300 transition-colors" href="#">
                  Status
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-green-500"></span>
                  All systems operational
                </span>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
