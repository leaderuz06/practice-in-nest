'use client'
import React, { useState } from "react";
import Link from "next/link";

type NavItem = {
  name: string;
  href: string;
  icon?: React.ReactNode;
};

const navItems: NavItem[] = [
  {
    name: "Home",
    href: "/",
    icon: (
      <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7m-9 2v8m4-8v8" />
      </svg>
    ),
  },
 
  { name: "Posts", href: "/admin/post" },
];

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
  <>
   <div className="hidden md:flex flex-col w-64 bg-gray-800l">
        <div className="flex flex-col flex-1 overflow-y-auto">
          <nav className="flex flex-col flex-1 overflow-y-auto bg-linear-to-b from-gray-700 to-blue-500 px-2 py-4 gap-6">
            
            {/* Top (toggle button) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center px-4 py-2 text-gray-100 hover:bg-gray-700 rounded-2xl"
            >
              <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {/* <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /> */}
              </svg>
              Dashboard
              <span className="ml-auto">{isOpen ? "▲" : "▼"}</span>
            </button>

            {/* Menu (toggle visibility) */}
            {isOpen && (
              <div className="flex flex-col flex-1 gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center px-4 py-2 text-gray-100 hover:bg-gray-400/25 rounded-2xl"
                  >
                    {item.icon ? item.icon : <span className="mr-3">•</span>}
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </nav>
        </div>
      </div>
  </>

  );
};

export default Sidebar;
