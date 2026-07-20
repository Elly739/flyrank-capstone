import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link href="/">Home</Link>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/profile">Profile</Link>
      <Link href="/settings">Settings</Link>
      <Link href="/about">About</Link>
      <Link href="/health">Health</Link>
    </nav>
  );
}
