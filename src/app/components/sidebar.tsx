"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faBorderAll,
  faChevronDown,
  faCircleQuestion,
  faGear,
  faHandHoldingDollar,
  faUserGraduate,
  faUserTie,
  faAddressCard,
} from "@fortawesome/free-solid-svg-icons";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { usePathname } from "next/navigation";
import { useSidebar } from "../contexts/SidebarContext";
import Logout from "../components/Logout";
import Link from "next/link";

export default function Sidebar() {
  const { isOpen } = useSidebar();
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", icon: faBorderAll, href: "/Dashboard" },
    {
      label: "Students",
      icon: faUserGraduate,
      children: [
        { label: "All Students", href: "/students" },
        { label: "Attendance", href: "/students/attendance" },
        { label: "Grades", href: "/students/grades" },
      ],
    },
    {
      label: "Employees",
      icon: faUserTie,
      children: [
        { label: "All Employees", href: "/employee" },
        { label: "Departments", href: "/employees/departments" },
        { label: "Performance", href: "/employees/performance" },
      ],
    },
    {
      label: "Calendar",
      icon: faAddressCard,
      children: [
        { label: "Daily Attendance", href: "/Attendance" },
        { label: "Staff Traacking", href: "/Attendance/staff" },
        { label: "Leaves & Holidays", href: "/Atendance/leaves" },
        { label: "Reports", href: "/Atendance/reports" },
      ],
    },
    {
      label: "Settings",
      icon: faGear,
      children: [
        { label: "Profile", href: "/settings/profile" },
        { label: "Security", href: "/settings/security" },
        { label: "Preferences", href: "/settings/preferences" },
      ],
    },
  ];

  return (
    <div
      className={`${
        isOpen ? "w-52" : "w-15"
      } bg-background text-text h-screen sticky top-0 transition-all duration-300 flex flex-col border-r`}
    >
      {/* Top user section */}
      <div className="flex items-center justify-between p-2 border-b border-border">
        {isOpen && <span className="text-sm font-medium">Garima Rai</span>}
        <Logout />
      </div>

      {/* Nav Items */}
      <nav className="flex-1 flex flex-col gap-1 p-2 mt-2">
        {navItems.map((item) =>
          item.children ? (
            <SidebarDisclosure
              key={item.label}
              icon={item.icon}
              label={item.label}
              items={item.children}
              isOpen={isOpen}
              pathname={pathname}
            />
          ) : (
            <Link
              key={item.label}
              href={item.href!}
              className={`flex items-center gap-2 p-2 rounded hover:bg-hover transition-all ${
                pathname === item.href
                  ? "bg-accent text-accent-foreground font-semibold"
                  : ""
              }`}
            >
              <FontAwesomeIcon icon={item.icon} />
              {isOpen && <span>{item.label}</span>}
            </Link>
          )
        )}
      </nav>

      {/* Bottom help section */}
      <div className="mt-auto p-2 border-t border-border flex items-center gap-2">
        <FontAwesomeIcon icon={faCircleQuestion} />
        {isOpen && <span>Help Center</span>}
      </div>
    </div>
  );
}

/* 🔽 SidebarDisclosure (Collapsible Section) */
function SidebarDisclosure({
  icon,
  label,
  items,
  isOpen,
  pathname,
}: {
  icon: any;
  label: string;
  items: { label: string; href: string }[];
  isOpen: boolean;
  pathname: string;
}) {
  const hasActiveChild = items.some((child) => pathname.startsWith(child.href));

  return (
    <Disclosure defaultOpen={hasActiveChild}>
      {({ open }) => (
        <>
          <DisclosureButton
            className={`flex items-center justify-between p-2 w-full rounded hover:bg-hover transition-all relative ${
              hasActiveChild ? "bg-accent text-accent-foreground font-semibold" : ""
            }`}
          >
            {hasActiveChild && (
              <span className="absolute left-0 top-0 h-full w-[3px] bg-accent rounded-r-md" />
            )}
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={icon} />
              {isOpen && <span>{label}</span>}
            </div>
            {isOpen && (
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`${open ? "rotate-180" : ""} transition-transform`}
              />
            )}
          </DisclosureButton>

          {isOpen && (
            <DisclosurePanel className="pl-8 text-muted-foreground flex flex-col gap-1">
              {items.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  className={`p-1 rounded hover:text-foreground transition ${
                    pathname === child.href ? "text-accent font-medium" : ""
                  }`}
                >
                  {child.label}
                </Link>
              ))}
            </DisclosurePanel>
          )}
        </>
      )}
    </Disclosure>
  );
}
