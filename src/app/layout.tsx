import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider } from "./contexts/SidebarContext";
import LayoutWrapper from "./components/SidebarContents/ClientWrapper";

export const metadata: Metadata = {
  title: "Shikshya Dashboard",
  description: "Dashboard layout with permanent sidebar and header",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-text">
        <SidebarProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </SidebarProvider>
      </body>
    </html>
  );
}
