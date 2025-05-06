import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Home, FileText, BrainCircuit, BarChart3, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex min-h-screen w-full">
        <Sidebar variant="sidebar" collapsible="icon">
          <SidebarHeader>
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-primary"
                >
                  <path d="M12 2L19.071 5.071C19.583 5.327 20 5.838 20 6.414V17.586C20 18.162 19.583 18.673 19.071 18.929L12 22L4.929 18.929C4.417 18.673 4 18.162 4 17.586V6.414C4 5.838 4.417 5.327 4.929 5.071L12 2Z" />
                  <path d="M12 22V12" />
                  <path d="M20 6L12 12" />
                  <path d="M4 6L12 12" />
                  <path d="M12 2L12 12" />
                  <path d="M17 10L7 15" />
                  <path d="M17 14L7 9" />
                </svg>
                <span className="sr-only">Career Compass</span>
              </Link>
          </SidebarHeader>
          <SidebarContent className="flex-1">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild href="/dashboard" tooltip="Dashboard">
                  <Link href="/dashboard"><Home /> <span>Dashboard</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild href="/resume-analysis" tooltip="Resume Analysis">
                 <Link href="/resume-analysis"><FileText /> <span>Resume Analysis</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild href="/mock-interview" tooltip="Mock Interview">
                  <Link href="/mock-interview"><BrainCircuit /> <span>Mock Interview</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild href="/settings" tooltip="Settings">
                        <Link href="/settings"><Settings /> <span>Settings</span></Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild href="/logout" tooltip="Logout">
                        <Link href="/logout"><LogOut /> <span>Logout</span></Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 dark:bg-muted/50">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
              {/* Header Content - Can add Breadcrumbs or Page Title here */}
            </div>
            <Avatar>
              <AvatarImage src="https://picsum.photos/40/40" alt="User Avatar" data-ai-hint="user avatar" />
              <AvatarFallback>CC</AvatarFallback>
            </Avatar>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
  );
}
