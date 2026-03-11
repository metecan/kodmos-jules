import React from "react";
import Link from "next/link";

export default function DashboardOverview() {
  return (
    <>
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-subtle px-6 py-3 bg-background-light dark:bg-background-dark">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
              <div className="size-6 text-primary">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold leading-tight tracking-tight">
                CloudDeploy
              </h2>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-slate-100 text-sm font-medium transition-colors"
                href="#"
              >
                Overview
              </a>
              <a
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-slate-100 text-sm font-medium transition-colors"
                href="#"
              >
                Integrations
              </a>
              <a
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-slate-100 text-sm font-medium transition-colors"
                href="#"
              >
                Activity
              </a>
              <a
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-slate-100 text-sm font-medium transition-colors"
                href="#"
              >
                Domains
              </a>
              <a
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-slate-100 text-sm font-medium transition-colors"
                href="#"
              >
                Usage
              </a>
            </nav>
          </div>
          <div className="flex flex-1 justify-end gap-4 items-center">
            <div className="relative hidden sm:block w-full max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <span className="material-symbols-outlined !text-lg">
                  search
                </span>
              </div>
              <input
                className="block w-full pl-10 pr-12 py-1.5 border border-border-subtle rounded-lg bg-slate-100 dark:bg-slate-900 text-sm placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                placeholder="Search projects..."
                type="text"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 font-sans text-[10px] font-medium text-slate-500 bg-slate-200 dark:bg-slate-800 rounded border border-border-subtle">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </div>
            <button className="flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 border border-border-subtle cursor-pointer hover:opacity-80 transition-opacity"
              data-alt="User profile avatar with colorful geometric pattern"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBDMDYuAUx7F7ZYSEi_S60hrMDBPuOKK5h_AKu2L_mxOc3u46CiAXqC20cp6VoZcgwF13Hw7V9zGEHwoChU4MgpVZQycTyPcpcWhGKFPIrzrFjh9AUtvbDJgK0z1n6hZIPvGF51cmEl-rT-dgIFWRfdKEAMUvk744lctKKUFhoJ67sv_RbRH4BxOs-gXbov88LrEtVn8uE1OvZiUUjuwTqWJUEhzt8qZdk8i7t_cIMFdbYjbEXhX79SlkmbQEHSfJHSVTWMU9yTAQ')" }}
            ></div>
          </div>
        </header>
        <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                Good morning, Developer
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Manage your cloud infrastructure and active deployments.
              </p>
            </div>
            <button className="inline-flex items-center justify-center px-4 py-2 bg-slate-900 dark:bg-slate-100 text-slate-100 dark:text-slate-900 text-sm font-bold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors">
              <span className="material-symbols-outlined mr-2 !text-lg">
                add
              </span>
              Add New...
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group flex flex-col p-5 border border-border-subtle bg-slate-50 dark:bg-card-bg rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-border-subtle flex items-center justify-center p-2">
                    <span className="material-symbols-outlined !text-2xl text-slate-800 dark:text-slate-100">
                      javascript
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      e-commerce-pro
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ecommerce-pro.deploy.app
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-primary/10 text-primary border border-primary/20 uppercase">
                  Production
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base">
                    account_tree
                  </span>
                  <span className="font-medium">main</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base text-slate-800 dark:text-slate-100">
                    terminal
                  </span>
                  <span>Initial deployment to edge</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                    Ready
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 ml-1">
                    2d ago
                  </span>
                </div>
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-200 dark:border-border-subtle bg-slate-800"
                    data-alt="GitHub integration icon"
                  >
                    <svg className="p-0.5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="group flex flex-col p-5 border border-border-subtle bg-slate-50 dark:bg-card-bg rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-border-subtle flex items-center justify-center p-2">
                    <span className="material-symbols-outlined !text-2xl text-slate-800 dark:text-slate-100">
                      data_object
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      marketing-site
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      marketing.agency.com
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-border-subtle uppercase">
                  Staging
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base">
                    account_tree
                  </span>
                  <span className="font-medium">develop</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base text-slate-800 dark:text-slate-100">
                    terminal
                  </span>
                  <span>Update landing page content</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                    Ready
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 ml-1">
                    5h ago
                  </span>
                </div>
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-200 dark:border-border-subtle bg-slate-800"
                    data-alt="GitLab integration logo"
                  >
                    <svg className="p-0.5 fill-white" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a.1.1 0 01.047.118L20.904 15.69H3.096L.001 4.688a.1.1 0 01.047-.118.099.099 0 01.122.02l3.41 4.319h14.84l3.41-4.32a.099.099 0 01.123-.019z" />
                      <path d="M12 24l-4.008-12.31h8.016L12 24z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="group flex flex-col p-5 border border-border-subtle bg-slate-50 dark:bg-card-bg rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-border-subtle flex items-center justify-center p-2">
                    <span className="material-symbols-outlined !text-2xl text-slate-800 dark:text-slate-100">
                      monitoring
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      admin-dashboard
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      admin.deploy.app
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-primary/10 text-primary border border-primary/20 uppercase">
                  Production
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base">
                    account_tree
                  </span>
                  <span className="font-medium">production</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base text-slate-800 dark:text-slate-100">
                    terminal
                  </span>
                  <span>Fix analytics event tracker</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                    Ready
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 ml-1">
                    1d ago
                  </span>
                </div>
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-200 dark:border-border-subtle bg-slate-800"
                    data-alt="Bitbucket integration logo"
                  >
                    <svg className="p-0.5 fill-white" viewBox="0 0 24 24">
                      <path d="M22.094 1.764L18.42 22.186a1.14 1.14 0 0 1-1.127.939H6.703a1.14 1.14 0 0 1-1.127-.939L1.906 1.764a.571.571 0 0 1 .56-.673h19.068a.571.571 0 0 1 .56.673zM15.42 14.653l.797-4.402H7.783l.797 4.402h6.84z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="group flex flex-col p-5 border border-border-subtle bg-slate-50 dark:bg-card-bg rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-border-subtle flex items-center justify-center p-2">
                    <span className="material-symbols-outlined !text-2xl text-slate-800 dark:text-slate-100">
                      hub
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      api-gateway
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      api.service.io
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-border-subtle uppercase">
                  Beta
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base">
                    account_tree
                  </span>
                  <span className="font-medium">v2-main</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base text-slate-800 dark:text-slate-100">
                    terminal
                  </span>
                  <span>Refactor auth middleware</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                    Ready
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 ml-1">
                    3h ago
                  </span>
                </div>
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-200 dark:border-border-subtle bg-slate-800"
                    data-alt="Azure DevOps integration logo"
                  >
                    <svg className="p-1 fill-white" viewBox="0 0 24 24">
                      <path d="M0 8.783l2.844-2.316L6.53 14.15l8.604-14.15h4.634l-11.77 19.34L0 8.783zm24 1.341l-3.316-2.526-2.843 6.632 6.16 3.473V10.124z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="group flex flex-col p-5 border border-border-subtle bg-slate-50 dark:bg-card-bg rounded-xl hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-border-subtle flex items-center justify-center p-2">
                    <span className="material-symbols-outlined !text-2xl text-slate-800 dark:text-slate-100">
                      description
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      documentation
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      docs.deploy.app
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-primary/10 text-primary border border-primary/20 uppercase">
                  Production
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base">
                    account_tree
                  </span>
                  <span className="font-medium">main</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined !text-base text-slate-800 dark:text-slate-100">
                    terminal
                  </span>
                  <span>Add deployment tutorials</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 dark:text-slate-400 uppercase tracking-tight">
                    Ready
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 ml-1">
                    1w ago
                  </span>
                </div>
                <div className="flex -space-x-1">
                  <div
                    className="w-5 h-5 rounded-full border border-slate-200 dark:border-border-subtle bg-slate-800"
                    data-alt="Github logo integration"
                  >
                    <svg className="p-0.5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="group flex flex-col items-center justify-center p-8 border border-dashed border-border-subtle bg-slate-100/30 dark:bg-slate-900/10 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-900/30 transition-all cursor-pointer">
              <div className="size-12 rounded-full border border-border-subtle flex items-center justify-center mb-4 text-slate-500">
                <span className="material-symbols-outlined !text-3xl">add</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Create a New Project
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Import from Git or start with a template
              </p>
            </div>
          </div>
        </main>
        <footer className="border-t border-border-subtle bg-background-light dark:bg-background-dark py-8 px-6 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 dark:text-slate-500 text-xs">
            <div className="flex items-center gap-4">
              <span>© 2024 CloudDeploy Inc.</span>
              <a className="hover:text-primary transition-colors" href="#">
                Privacy Policy
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Terms of Service
              </a>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="font-medium">All systems operational</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
