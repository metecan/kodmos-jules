import React from "react";
import Link from "next/link";

export default function EnvironmentVariablesSettings() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <header className="flex items-center justify-between border-b border-border-muted px-6 py-3 bg-background-dark sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="size-6 bg-white flex items-center justify-center rounded">
                <span className="material-symbols-outlined text-black text-sm">
                  filter_vintage
                </span>
              </div>
              <h2 className="text-white text-sm font-bold tracking-tight">
                CloudPlatform
              </h2>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                className="text-slate-400 hover:text-white text-xs font-medium transition-colors"
                href="#"
              >
                Projects
              </a>
              <a
                className="text-slate-400 hover:text-white text-xs font-medium transition-colors"
                href="#"
              >
                Deployments
              </a>
              <a
                className="text-slate-400 hover:text-white text-xs font-medium transition-colors"
                href="#"
              >
                Usage
              </a>
              <a className="text-white text-xs font-medium" href="#">
                Settings
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg">
                search
              </span>
              <input
                className="bg-slate-900 border border-border-muted rounded-lg pl-10 pr-4 py-1.5 text-xs w-64 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Search..."
                type="text"
              />
            </div>
            <div className="flex gap-2">
              <button className="p-1.5 rounded-lg border border-border-muted hover:bg-slate-900 text-slate-400 hover:text-white">
                <span className="material-symbols-outlined text-xl">
                  notifications
                </span>
              </button>
              <div className="size-8 rounded-full border border-border-muted bg-primary/20 flex items-center justify-center overflow-hidden">
                <img
                  alt="User Profile"
                  className="w-full h-full"
                  data-alt="User avatar with a minimalistic illustrative style"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARhUZsaZzp8LJ0jXfPwJrkONaM3KIyMdp2dPQwLETK66_mbgcdR72gMlXkxbBMp1nhsv4nKBTX41XdTSrzo-XBAzomEpL3jDbhaJHcgryfARn4oYszP1YjfkyoSnD0ja3UzwTmU5_o7bSqCOnniATFHJ3Jy-q23SGDHn_OT_u31kQsiWmA-cf3OvR8c1mOCA176xH7YOgXkwTN6zJNK_6c6xMQlIxl0d5A0rgokduwlxEPLVvfggNud92Ms0vjllRfjqcvROEsXg"
                />
              </div>
            </div>
          </div>
        </header>
        <div className="flex flex-1 max-w-[1200px] w-full mx-auto px-6 py-10 gap-12">
          <aside className="w-64 shrink-0 hidden lg:block">
            <div className="flex flex-col gap-1 sticky top-24">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 px-3">
                Project Settings
              </h3>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  settings
                </span>{" "}
                General
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  language
                </span>{" "}
                Domains
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  account_tree
                </span>{" "}
                Git
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  extension
                </span>{" "}
                Integrations
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm active-nav font-medium rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">key</span>{" "}
                Environment Variables
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  memory
                </span>{" "}
                Functions
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">
                  shield_lock
                </span>{" "}
                Security
              </a>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                Environment Variables
              </h1>
              <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
                Manage environment variables for your project deployments. These
                are encrypted and securely stored for your security.
              </p>
            </div>

            <section className="bg-background-dark border border-border-muted rounded-xl p-6 mb-12">
              <h2 className="text-lg font-semibold text-white mb-6">
                Add New Variable
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Variable Name
                  </label>
                  <input
                    className="w-full bg-background-dark border border-border-muted rounded-lg px-4 py-2.5 text-sm font-mono text-white placeholder:text-slate-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="e.g. DATABASE_URL"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Value
                  </label>
                  <input
                    className="w-full bg-background-dark border border-border-muted rounded-lg px-4 py-2.5 text-sm font-mono text-white placeholder:text-slate-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="••••••••••••"
                    type="password"
                  />
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">
                    Environments
                  </label>
                  <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        defaultChecked
                        className="rounded border-border-muted bg-slate-900 text-primary focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                        Production
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        defaultChecked
                        className="rounded border-border-muted bg-slate-900 text-primary focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                        Preview
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        defaultChecked
                        className="rounded border-border-muted bg-slate-900 text-primary focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer"
                        type="checkbox"
                      />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                        Development
                      </span>
                    </label>
                  </div>
                </div>
                <button className="bg-white text-black hover:bg-slate-200 transition-colors px-6 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 min-w-[100px]">
                  Add
                </button>
              </div>
            </section>

            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                  Project Variables
                </h2>
                <span className="text-xs text-slate-500">
                  3 Variables Found
                </span>
              </div>

              <div className="bg-background-dark border border-border-muted rounded-lg hover:border-slate-600 transition-all px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-white font-medium">
                      STRIPE_SECRET_KEY
                    </span>
                    <div className="flex gap-1.5">
                      <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20">
                        Production
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tracking-widest mt-1">
                    ••••••••••••••••••••••••••••••••
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-all"
                    title="Copy value"
                  >
                    <span className="material-symbols-outlined text-xl">
                      content_copy
                    </span>
                  </button>
                  <button
                    className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-500 transition-all"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-xl">
                      delete
                    </span>
                  </button>
                </div>
              </div>

              <div className="bg-background-dark border border-border-muted rounded-lg hover:border-slate-600 transition-all px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-white font-medium">
                      NEXT_PUBLIC_API_URL
                    </span>
                    <div className="flex gap-1.5">
                      <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded border border-border-muted">
                        Preview
                      </span>
                      <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded border border-border-muted">
                        Development
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tracking-widest mt-1">
                    https://api.staging.internal
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-all"
                    title="Copy value"
                  >
                    <span className="material-symbols-outlined text-xl">
                      content_copy
                    </span>
                  </button>
                  <button
                    className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-500 transition-all"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-xl">
                      delete
                    </span>
                  </button>
                </div>
              </div>

              <div className="bg-background-dark border border-border-muted rounded-lg hover:border-slate-600 transition-all px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-white font-medium">
                      REVALIDATE_TOKEN
                    </span>
                    <div className="flex gap-1.5">
                      <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20">
                        Production
                      </span>
                      <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded border border-border-muted">
                        Preview
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tracking-widest mt-1">
                    ••••••••••••••••
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-all"
                    title="Copy value"
                  >
                    <span className="material-symbols-outlined text-xl">
                      content_copy
                    </span>
                  </button>
                  <button
                    className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-500 transition-all"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-xl">
                      delete
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 py-6 px-2 text-slate-500">
                <span className="material-symbols-outlined text-lg">info</span>
                <p className="text-xs">
                  To use these variables locally, run{" "}
                  <code className="font-mono text-primary bg-primary/5 px-1.5 py-0.5 rounded">
                    cloud-cli env pull
                  </code>{" "}
                  in your terminal.
                </p>
              </div>
            </div>
          </main>
        </div>

        <footer className="mt-auto border-t border-border-muted py-8 px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <a className="hover:text-white transition-colors" href="#">
                Documentation
              </a>
              <a className="hover:text-white transition-colors" href="#">
                Privacy Policy
              </a>
              <a className="hover:text-white transition-colors" href="#">
                Terms of Service
              </a>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-emerald-500"></div>
              <span className="text-xs text-slate-500">
                All systems operational
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
