import React from "react";
import Link from "next/link";

export default function ProjectAnalytics() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <header className="flex items-center justify-between border-b border-slate-800 bg-black/50 backdrop-blur-md px-6 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 text-primary">
              <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                <span className="material-symbols-outlined text-primary">
                  cloud_done
                </span>
              </div>
              <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight">
                Cloud Platform
              </h2>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
                href="#"
              >
                Projects
              </a>
              <a
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
                href="#"
              >
                Deployments
              </a>
              <a
                className="text-primary text-sm font-medium transition-colors"
                href="#"
              >
                Analytics
              </a>
              <a
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
                href="#"
              >
                Logs
              </a>
              <a
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
                href="#"
              >
                Settings
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <label className="relative hidden sm:block">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <span className="material-symbols-outlined text-[20px]">
                  search
                </span>
              </span>
              <input
                className="bg-slate-900/50 border border-slate-800 text-slate-200 text-sm rounded-lg focus:ring-primary focus:border-primary block w-64 pl-10 p-2"
                placeholder="Search resources..."
                type="text"
              />
            </label>
            <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-700">
              <img
                alt="User Avatar"
                data-alt="User profile avatar illustration"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2WAjOk3yyAShpIiPjv4LrDIzR3TG0_vKSNh4e5CF0-q9YLGxM6uhi4yA8wgCYc0liZkgWFQoybJR9DIykFuem8WlrEfPjvYX26mNONtH1DS8EAmnLYQCUeFabzqRcCH97GzfczVUVvJPSx3ZOrR4jaiMmZ1zrb9fTxqCxtYbqAkqMQtfvJb046ixnIqc9HdCyEpzYvxstqGXx8YNEq26sIZk_dchAX0NsAr13Uw1uUjaY1otZO9S4YCq1-i0nE_M4eBiKVKG8_g"
              />
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto w-full px-6 py-8">
          <nav className="flex items-center gap-2 text-sm mb-6 text-slate-400">
            <a className="hover:text-primary transition-colors" href="#">
              User
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <span className="text-slate-100 font-medium">my-awesome-app</span>
          </nav>

          <div className="flex items-center gap-4 mb-8">
            <div className="size-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-white text-2xl">
                analytics
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Project Analytics
              </h1>
              <p className="text-slate-400 text-sm font-mono">
                production-cluster-01
              </p>
            </div>
          </div>

          <div className="border-b border-slate-800 mb-8 overflow-x-auto">
            <div className="flex gap-8 min-w-max">
              <a
                className="pb-4 text-sm font-semibold text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition-all"
                href="#"
              >
                Project
              </a>
              <a
                className="pb-4 text-sm font-semibold text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition-all"
                href="#"
              >
                Deployments
              </a>
              <a
                className="pb-4 text-sm font-semibold text-primary border-b-2 border-primary transition-all"
                href="#"
              >
                Analytics
              </a>
              <a
                className="pb-4 text-sm font-semibold text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition-all"
                href="#"
              >
                Logs
              </a>
              <a
                className="pb-4 text-sm font-semibold text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition-all"
                href="#"
              >
                Settings
              </a>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  speed
                </span>
                Web Vitals
              </h3>
              <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                Last 24 hours
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                    Largest Contentful Paint
                  </span>
                  <span className="material-symbols-outlined text-green-500">
                    check_circle
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">1.2s</span>
                  <span className="text-green-500 text-sm font-medium">
                    Good
                  </span>
                </div>
                <div className="mt-4 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full w-[85%]"></div>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                    First Input Delay
                  </span>
                  <span className="material-symbols-outlined text-yellow-500">
                    warning
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">105ms</span>
                  <span className="text-yellow-500 text-sm font-medium">
                    Needs Work
                  </span>
                </div>
                <div className="mt-4 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-yellow-500 h-full w-[65%]"></div>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                    Cumulative Layout Shift
                  </span>
                  <span className="material-symbols-outlined text-red-500">
                    error
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">0.32</span>
                  <span className="text-red-500 text-sm font-medium">Poor</span>
                </div>
                <div className="mt-4 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[40%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-cyan-400">
                  monitoring
                </span>
                Real-time Traffic
              </h3>
              <div className="flex gap-2">
                <button className="bg-primary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-lg border border-primary/30">
                  Live
                </button>
                <button className="bg-slate-900 text-slate-400 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-800 hover:text-white transition-colors">
                  History
                </button>
              </div>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-[320px] relative overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-cyan-500/10 to-transparent pointer-events-none"></div>
              <div className="flex h-full items-end gap-1">
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[30%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[45%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[60%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[40%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[75%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[85%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[95%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[80%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[60%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[50%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[65%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[70%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[55%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[40%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
                <div className="flex-1 bg-cyan-500/20 rounded-t h-[35%] border-t-2 border-cyan-400/50 shadow-[0_-4px_10px_rgba(34,211,238,0.2)]"></div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  link
                </span>
                Top Paths
              </h3>
              <button className="text-sm font-medium text-primary hover:underline">
                View full report
              </button>
            </div>
            <div className="overflow-hidden border border-slate-800 rounded-xl bg-slate-900/40">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800/50">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                      Path
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 text-right">
                      Visitors
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 text-right">
                      Unique
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 text-right">
                      Avg. Duration
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-slate-500">
                          description
                        </span>
                        <code className="font-mono text-sm text-primary">
                          /dashboard
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200 font-medium">
                      12,402
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      8,104
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      2m 45s
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-slate-500">
                          description
                        </span>
                        <code className="font-mono text-sm text-primary">
                          /api/v1/deployments
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200 font-medium">
                      8,211
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      2,550
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      0m 12s
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-slate-500">
                          description
                        </span>
                        <code className="font-mono text-sm text-primary">
                          /settings/billing
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200 font-medium">
                      4,550
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      4,100
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      1m 15s
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-slate-500">
                          description
                        </span>
                        <code className="font-mono text-sm text-primary">
                          /blog/release-notes-v2
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200 font-medium">
                      3,901
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      3,200
                    </td>
                    <td className="px-6 py-4 text-right text-slate-200">
                      4m 50s
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
        <footer className="mt-auto border-t border-slate-800 px-6 py-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-slate-500">
              <span className="material-symbols-outlined text-[18px]">
                verified_user
              </span>
              <span className="text-xs">
                System Status: All systems operational
              </span>
            </div>
            <div className="flex gap-6">
              <a
                className="text-xs text-slate-500 hover:text-slate-300"
                href="#"
              >
                Docs
              </a>
              <a
                className="text-xs text-slate-500 hover:text-slate-300"
                href="#"
              >
                API
              </a>
              <a
                className="text-xs text-slate-500 hover:text-slate-300"
                href="#"
              >
                Privacy
              </a>
              <a
                className="text-xs text-slate-500 hover:text-slate-300"
                href="#"
              >
                Terms
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
