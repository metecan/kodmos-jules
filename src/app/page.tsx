import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-24">
      <h1 className="text-4xl font-bold mb-8">CloudDeploy App</h1>
      <div className="flex flex-col gap-4">
        <Link href="/Dashboard_Overview" className="text-blue-500 hover:underline">Dashboard Overview</Link>
        <Link href="/Environment_Variables_Settings" className="text-blue-500 hover:underline">Environment Variables Settings</Link>
        <Link href="/Login_Page" className="text-blue-500 hover:underline">Login Page</Link>
        <Link href="/Project_Analytics" className="text-blue-500 hover:underline">Project Analytics</Link>
        <Link href="/Project_Logs" className="text-blue-500 hover:underline">Project Logs</Link>
      </div>
    </main>
  );
}
