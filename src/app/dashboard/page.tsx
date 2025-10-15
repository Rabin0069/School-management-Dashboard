import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faGraduationCap,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import SchoolInfoCard from "./components/SchoolCard";
import StatCard from "./components/StatCard";
import ChartsSection from "./components/ChartSection";
// import DarkLightMode from "../components/DarkMode";
// import Sidebar from "../sidebar/sidebar";
// import SidebarToggle from "../sidebar/SidebarToggle";
// import { SidebarProvider, useSidebar } from "../contexts/SidebarContext";
// import Notification from "../components/Notification";
// import DashboardCards from "./components/AttendancenApplication";
import AttendancenLeave from "./components/AttendancenApplication";
import Attendance from "./Attendance and leave/page";
export default function Dashboard() {
  return (
  // <SidebarProvider>
  <div className="flex h-screen">
  
  {/* // <Sidebar /> */}

  {/* Main 
  <div className="flex-1 flex flex-col">
    {/* Permanent Header */}
    {/* <div className="fixed top-0 left-0 right-0 h-16 text-text bg-background  border-b z-50 flex items-center justify-between px-8 shadow-md"> */}
      {/* Left: Brand */}
      {/* <div className="flex items-center space-x-3 text-lg font-bold">
        <FontAwesomeIcon icon={faGraduationCap} className="text-2xl" />
        <span>Shikshya</span> <SidebarToggle  />
      </div> */}

      {/* Center: Dashboard Title */}
      {/* <div className="text-2xl font-bold">Dashboard</div> */}

      {/* Right: Icons */}
      {/* <div className="flex items-center space-x-4">
        <Notification />
        <DarkLightMode />
      </div> */}
    {/* </div> */}

    {/* Main content with padding to avoid being hidden under fixed header */}
    <div className="flex-1 p-8 pt-20 ">
      <SchoolInfoCard />
      <StatCard />
      <ChartsSection />
      <Attendance />
    </div>
  </div>
// </SidebarProvider>

  );
}