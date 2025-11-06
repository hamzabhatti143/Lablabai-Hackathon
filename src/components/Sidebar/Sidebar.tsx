"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

type SideProps = {
  active: string
  setActive: React.Dispatch<React.SetStateAction<string>>
}

const menu = [
  { name: "Dashboard", icon: "📊" },
  { name: "Start New Chat", icon: "💬" },
  { name: "History", icon: "🕒" },
]

export default function Sidebar({ active, setActive }: SideProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* mobile top bar */} 
<div className="md:hidden flex items-center h-14 px-4 border-b border-gray-200 bg-[#F0F7FB] text-[#2F2440]">
  <button onClick={() => setOpen(true)}>
    <Menu />
  </button>
  <div className="text-xl font-bold ml-3">Soft GPT</div>
</div>

{/* overlay */}
{open && (
  <div
    onClick={() => setOpen(false)}
    className="fixed inset-0 bg-black/40 z-40 md:hidden"
  />
)}

{/* sidebar */}
<aside
  className={`fixed md:static top-0 left-0 w-64 h-screen border-r border-gray-200 flex flex-col bg-[#F0F7FB] text-[#2F2440] z-50 
  transition-transform duration-300
  ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
>
  {/* close on mobile */}
  <div className="md:hidden flex justify-end p-4">
    <button onClick={() => setOpen(false)}>
      <X />
    </button>
  </div>

  {/* logo */}
  <div className="px-5 py-6 text-3xl font-bold hidden md:block">
    Soft GPT
  </div>

  {/* menu */}
  <nav className="flex-1 pt-4 md:pt-0">
    {menu.map(item => (
      <button
        key={item.name}
        onClick={() => {
          setActive(item.name)
          setOpen(false)
        }}
        className={`w-full flex items-center gap-3 px-5 py-3 text-sm font-medium cursor-pointer
        ${
          active === item.name
            ? "bg-[#AA00FF] text-white rounded-r-xl"
            : "text-[#2F2440] hover:bg-[#e0d9ff]"
        }`}
      >
        <span className="text-lg">{item.icon}</span>
        {item.name}
      </button>
    ))}
  </nav>

  {/* profile */}
  <div className="border-t border-gray-300 px-5 py-4 flex items-center gap-3">
    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold">
      A
    </div>
    <div className="text-sm font-medium">Alexandra</div>
  </div>
</aside>
    </>
  )
}