"use client";

import { useSidebar } from "@/app/contexts/SidebarContext";
import Sidebar from "../sidebar"; 
import SidebarToggle from "../SidebarContents/SidebarToggle";
import { ReactNode } from "react";
import Notification from "../Notification";  
import DarkLightMode from "../DarkMode";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LayoutWrapper({ children }: { children: ReactNode }) {
  const { isOpen } = useSidebar();
  const sidebarWidth = isOpen ? "w-52" : "w-15";

  return (
    <div className="flex h-screen">
      <aside
        className={`${sidebarWidth}  border-r border-border flex flex-col transition-all duration-300`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center bg-background text-text  justify-between p-1.5 pb-4.25 border-b">
          {isOpen && (
            <span className="font-bold text-lg flex items-center gap-2">
              <FontAwesomeIcon icon={faGraduationCap} className="text-2xl" />
              Shikshya
            </span>
          )}
          <SidebarToggle />
        </div>

        {/* Sidebar Menu */}
        <Sidebar />
      </aside>

      {/* Right side: header + main */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 flex items-center justify-between border-b px-4 text-text border-border bg-background z-50">
          <div className="text-2xl text-center font-bold">Dashboard</div>
          <div className="flex items-center space-x-2">
            <Notification />
            <DarkLightMode />
          </div>
        </header>

        <main className="flex-1 p-4 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
