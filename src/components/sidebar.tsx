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
          <Link href="/dashboard" className="flex items-center gap-3 text-white">
            <div className="size-10">
              <svg
                width="48"
                height="48"
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
                aria-labelledby="logoTitle"
                role="img"
              >
                <title id="logoTitle">CorporateSaathi Logo</title>
                <g id="logo-group">
                  <circle cx="190" cy="140" r="55" fill="#959698" />
                  <circle cx="310" cy="140" r="55" fill="#1B2A41" />
                  <path
                    d="M 165 210 C 140 230, 170 350, 250 400 C 280 360, 320 300, 320 250 C 300 270, 250 330, 220 330 C 190 330, 200 270, 230 240 L 165 210 Z"
                    fill="#959698"
                  />
                  <path
                    d="M 145 210 C 110 260, 110 380, 185 450 C 165 400, 155 320, 175 260 L 145 210 Z"
                    fill="#1B2A41"
                  />
                  <path
                    d="M 355 210 C 390 260, 390 380, 315 450 C 335 400, 345 320, 325 260 L 355 210 Z"
                    fill="#444244"
                  />
                  <path
                    d="M 335 210 C 300 170, 210 210, 180 300 C 200 330, 230 380, 250 400 C 220 350, 250 280, 300 260 C 320 250, 330 230, 335 210 Z"
                    fill="#1B2A41"
                  />
                </g>
              </svg>
            </div>
            <span className="text-lg font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>CorporateSaathi.com</span>
          </Link>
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
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="size-8">
            <svg
              width="48"
              height="48"
              viewBox="0 0 500 500"
              xmlns="http://www.w3.org/2000/svg"
              aria-labelledby="logoTitle"
              role="img"
            >
              <title id="logoTitle">CorporateSaathi Logo</title>
              <g id="logo-group">
                <circle cx="190" cy="140" r="55" fill="#959698" />
                <circle cx="310" cy="140" r="55" fill="#1B2A41" />
                <path
                  d="M 165 210 C 140 230, 170 350, 250 400 C 280 360, 320 300, 320 250 C 300 270, 250 330, 220 330 C 190 330, 200 270, 230 240 L 165 210 Z"
                  fill="#959698"
                />
                <path
                  d="M 145 210 C 110 260, 110 380, 185 450 C 165 400, 155 320, 175 260 L 145 210 Z"
                  fill="#1B2A41"
                />
                <path
                  d="M 355 210 C 390 260, 390 380, 315 450 C 335 400, 345 320, 325 260 L 355 210 Z"
                  fill="#444244"
                />
                <path
                  d="M 335 210 C 300 170, 210 210, 180 300 C 200 330, 230 380, 250 400 C 220 350, 250 280, 300 260 C 320 250, 330 230, 335 210 Z"
                  fill="#1B2A41"
                />
              </g>
            </svg>
          </div>
          <span className="text-base font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>CorporateSaathi.com</span>
        </Link>
        <button className="flex items-center justify-center p-2">
          <MenuIcon />
        </button>
      </header>
    );
  };