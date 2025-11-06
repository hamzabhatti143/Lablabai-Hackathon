"use client";
import Dashboard from "@/components/Dashboard/Dashboard";
import History from "@/components/History/History";
import NewChat from "@/components/NewChat/NewChat";
import Sidebar from "@/components/Sidebar/Sidebar";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [active, setActive] = useState("Dashboard")
  return (
    <>
     <div className="flex h-screen bg-[#F0F7FB]">
      <Sidebar active={active} setActive={setActive} />

      <main className="flex-1 overflow-y-auto p-6 text-white">
        {active === "Dashboard" && <Dashboard />}
        {active === "Start New Chat" && <NewChat />}
        {active === "History" && <History />}
      </main>
    </div>
    </>
  );
}
