import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 border-b">
      <Link href="/" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Home</Link>
      <Link href="/dashboard" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Dashboard</Link>
      <Link href="/profile" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Profile</Link>
      <Link href="/settings" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Settings</Link>
      <Link href="/about" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">About</Link>
      <Link href="/health" className="px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Health</Link>
    </nav>
  );
}
