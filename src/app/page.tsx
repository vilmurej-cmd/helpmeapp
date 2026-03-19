"use client";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto text-center">
  <p className="text-6xl mb-6">🤝</p>
  <h1 className="text-4xl font-black mb-4" style={{color:"#F97316"}}>HELP ME</h1>
  <p className="text-xl text-gray-500 mb-8">Phone help that&apos;s patient and kind. Always free.</p>
  <div className="space-y-4">
    <Link href="/ask" className="big-btn justify-center" style={{backgroundColor:"#F97316"}}>❓ ASK A QUESTION</Link>
    <Link href="/common" className="big-btn justify-center" style={{backgroundColor:"#3B82F6"}}>📋 COMMON QUESTIONS</Link>
    <Link href="/basics" className="big-btn justify-center" style={{backgroundColor:"#22C55E"}}>📱 PHONE BASICS</Link>
  </div>
  <p className="text-sm text-gray-300 mt-8">Always free. A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App</p>
</div></div>);}
