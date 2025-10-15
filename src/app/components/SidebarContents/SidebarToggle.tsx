"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import { useSidebar } from "../../contexts/SidebarContext";

export default function SidebarToggle() {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className="p-2 rounded hover:bg-gray-300"
    >
      <FontAwesomeIcon icon={faSliders} className="text-xl cursor-pointer" />
    </button>
  );
}
