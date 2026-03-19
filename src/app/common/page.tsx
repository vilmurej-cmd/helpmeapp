"use client";import Link from "next/link";
const qs=[{q:"How do I make the text bigger?",a:"Go to your phone's Settings, then Display, then Text Size. Move the slider to the right."},{q:"How do I send a photo?",a:"Open your Messages app, tap the camera icon next to the text box, take a photo or choose one, then tap Send."},{q:"My phone is running slow",a:"Try restarting your phone. Hold the power button for 3 seconds, then tap Restart."},{q:"How do I connect to WiFi?",a:"Go to Settings, tap WiFi, make sure it's turned ON, then tap your network name and enter the password."},{q:"What does this notification mean?",a:"Notifications are messages from your apps. Swipe down from the top of your screen to see them. Tap one to open it."}];
export default function CommonPage(){return(<div className="min-h-screen bg-white px-6 py-8"><div className="max-w-md mx-auto">
  <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
  <h1 className="text-3xl font-black mb-6 text-center">Common Questions</h1>
  <div className="space-y-4">{qs.map((q,i)=>(<details key={i} className="bg-blue-50 rounded-2xl" style={{borderWidth:3,borderColor:"#BFDBFE"}}>
    <summary className="p-5 text-xl font-bold cursor-pointer list-none">{q.q}</summary>
    <div className="px-5 pb-5"><p className="text-lg text-gray-600 leading-relaxed">{q.a}</p></div>
  </details>))}</div>
</div></div>);}
