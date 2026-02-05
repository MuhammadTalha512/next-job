"use client"
import Link from "next/link";

export default function Navbar(){
    return (
        <nav className="bg-black text-white px-6 py-4 flex justify-between">
            <Link href="/" className="text-xl font-bold">
             JobBoard
            </Link>
             <div className="space-x-4">
            <Link href="/jobs">Jobs</Link>
            <Link href="/admin/post">Post Job</Link>
      </div>
        </nav>
    )
}