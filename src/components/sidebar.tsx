"use client";
import {
    DashboardIcon,
    DescriptionIcon,
    FolderOpenIcon,
    HelpOutlineIcon,
    SettingsIcon,
    LogoutIcon,
    Logo,
    MenuIcon,
  } from "./icons";
  import Link from "next/link";
  import { usePathname, useRouter } from "next/navigation";
  import { useAuth } from "@/lib/contexts/AuthContext";

  const sidebarItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: DashboardIcon,
    },
    {
      name: "My Applications",
      href: "/dashboard/applications",
      icon: DescriptionIcon,
    },
    {
      name: "My Documents",
      href: "/dashboard/documents",
      icon: FolderOpenIcon,
    },
    {
      name: "Support / Help",
      href: "/dashboard/support",
      icon: HelpOutlineIcon,
    },
  ];

  export const Sidebar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const { logout, user } = useAuth();

    const handleLogout = () => {
      logout();
    };

    return (
      <aside className="fixed inset-y-0 left-0 z-20 w-72 bg-primary text-white flex-col justify-between p-6 hidden lg:flex">
        <div className="flex flex-col gap-10">
          <div className="flex items-center gap-3 text-white">
            <div className="size-7">
              <Logo />
            </div>
            <h1 className="text-xl font-display font-bold">Corporatesathi</h1>
          </div>
          <nav className="flex flex-col gap-2">
            {sidebarItems.map((item) => {
              const isActive = item.href === '/dashboard' 
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative flex items-center gap-3 px-4 py-2.5 rounded text-white/80 hover:bg-white/10 transition-colors ${
                    isActive ? "bg-white/10 font-semibold text-white" : ""
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-secondary-accent rounded-r-full"></div>
                  )}
                  <item.icon />
                  <p className="text-sm font-medium">{item.name}</p>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-col gap-1 border-t border-white/20 pt-4">
          <div className="px-4 py-2 mb-2">
            <p className="text-xs text-white/60">Logged in as</p>
            <p className="text-sm font-medium text-white truncate">{user?.email}</p>
          </div>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 px-4 py-2.5 rounded text-white/80 hover:bg-white/10 transition-colors"
          >
            <SettingsIcon />
            <p className="text-sm font-medium">Profile & Settings</p>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded text-white/80 hover:bg-white/10 transition-colors w-full text-left"
          >
            <LogoutIcon />
            <p className="text-sm font-medium">Logout</p>
          </button>
        </div>
      </aside>
    );
  };

  export const MobileHeader = () => {
    return (
      <header className="sticky top-0 z-10 lg:hidden flex items-center justify-between w-full p-4 bg-primary text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="size-6">
            <Logo />
          </div>
          <h1 className="text-lg font-display font-bold">Corporatesathi</h1>
        </div>
        <button className="flex items-center justify-center p-2">
          <MenuIcon />
        </button>
      </header>
    );
  };