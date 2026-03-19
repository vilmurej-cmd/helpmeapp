"use client";import Link from "next/link";
const basics=[{t:"What is WiFi?",d:"WiFi is how your phone connects to the internet without using cell phone data. It's like an invisible cable."},{t:"What is an App?",d:"An app is a program on your phone. Like a TV channel, but for your phone. Each app does something different."},{t:"What is the Cloud?",d:"The 'cloud' is just a computer somewhere else that stores your photos and files. They're safe even if you lose your phone."},{t:"What is a Password?",d:"A password is like a key to your digital accounts. Keep them secret and write them down in a safe place."}];
export default function BasicsPage(){return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
  <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
  <h1 className="text-3xl font-black mb-6 text-center">Phone Basics</h1>
  <div className="space-y-4">{basics.map(b=>(<div key={b.t} className="bg-green-50 rounded-2xl p-6" style={{borderWidth:3,borderColor:"#BBF7D0"}}><p className="text-xl font-black mb-2">{b.t}</p><p className="text-lg text-gray-600 leading-relaxed">{b.d}</p></div>))}</div>
</div></div>);}
