"use client"

import React from 'react'
import { Moon, LogOut, User, Trash2 } from "lucide-react";
const History = () => {
    const historyItem = {
    title: "Tell me a joke",
    time: "1 week ago"
  }
  return (
    <>
     <div className="w-full h-full bg-[#F0F7FB] p-6">

      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-8 ">
        <h1 className="text-3xl font-bold text-[#9d00ff]">History</h1>

        <div className="flex items-center gap-4 text-[#2F2440]">
          <button><Moon /></button>
          <button><LogOut /></button>
          <div className="w-9 h-9 rounded-full bg-[#2F2440] text-white flex items-center justify-center font-semibold text-sm">
            AC
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mb-10 max-w-3xl bg-white">
        <input
          type="text"
          placeholder="Search your topic history here..."
          className="w-full rounded-xl border text-black border-gray-300 px-4 py-3 outline-none"
        />
      </div>

      {/* LIST ONE ITEM */}
      <div className="max-w-3xl">
        <div className="flex items-center justify-between bg-white px-4 py-4 rounded-xl border border-gray-200">
          <div>
            <p className="font-medium text-[#2F2440]">{historyItem.title}</p>
            <p className="text-xs text-gray-500">{historyItem.time}</p>
          </div>

          <button>
            <Trash2 className="text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>

    </div>
    </>
  )
}

export default History
