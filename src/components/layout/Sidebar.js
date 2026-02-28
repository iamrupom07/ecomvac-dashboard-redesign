"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/navData";
import { ChevronDown, ChevronRight, LogOut, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const pathname = usePathname();
  // Initialize with 'Dashboard' open to match the image
  const [expandedMenu, setExpandedMenu] = useState("Dashboard");

  const handleSubmenuToggle = (title) => {
    setExpandedMenu(expandedMenu === title ? null : title);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* 1. BRAND HEADER (Dark Background) */}
      <div className="flex items-center gap-2 px-5 h-16 bg-[#1a1f36] flex-shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded bg-gradient-to-tr from-orange-400 to-orange-600">
          <ShoppingBag className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-wide">
            ecomvac
          </h1>
          <p className="text-[10px] text-gray-400 leading-none">
            e-commerce solution
          </p>
        </div>
      </div>

      {/* 2. SCROLLABLE NAVIGATION */}
      <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        {/* Navigation Label */}
        <div className="px-5 mb-3">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            Navigation
          </p>
          <div className="h-px bg-gray-100 mt-2"></div>
        </div>

        {/* Menu Items */}
        <div className="space-y-1">
          {NAV_ITEMS.map((item, idx) => {
            const isExpanded = expandedMenu === item.title;
            const isParentActive =
              item.subMenuItems?.some((sub) => sub.path === pathname) ||
              item.path === pathname ||
              isExpanded;

            return (
              <div key={idx}>
                {/* Parent Item */}
                <button
                  onClick={() =>
                    item.submenu ? handleSubmenuToggle(item.title) : null
                  }
                  className={`relative w-full flex items-center justify-between px-5 py-3 transition-colors text-[13px] font-medium group
                    ${
                      isExpanded
                        ? "bg-[#1a1f36] text-white" // Active Dark Background like image
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900" // Inactive Light
                    }
                  `}
                >
                  {/* Left Border for active state (optional detail) */}
                  {isExpanded && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
                  )}

                  <div className="flex items-center gap-3">
                    <item.icon
                      className={`w-4 h-4 ${isExpanded ? "text-white" : "text-gray-500"}`}
                    />
                    <span>{item.title}</span>
                  </div>

                  {item.submenu &&
                    (isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
                    ))}
                </button>

                {/* Submenu Items */}
                <AnimatePresence>
                  {item.submenu && isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-white"
                    >
                      <div className="py-1">
                        {item.subMenuItems.map((subItem, subIdx) => (
                          <Link
                            key={subIdx}
                            href={subItem.path}
                            className={`flex items-center gap-3 pl-12 pr-4 py-2 text-[13px] transition-colors
                              ${
                                pathname === subItem.path
                                  ? "text-orange-600 font-medium"
                                  : "text-gray-500 hover:text-gray-800"
                              }
                            `}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${pathname === subItem.path ? "bg-orange-600" : "bg-gray-300"}`}
                            ></span>
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Logout Button (Bottom of list) */}
          <button className="w-full flex items-center gap-3 px-5 py-3 text-[13px] font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors mt-4">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Optional: Version footer like image */}
      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
        <p className="text-[10px] text-gray-400">v1.0.2 © 2024 Ecomvac</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 h-screen sticky top-0 z-30 shadow-xl shadow-gray-200/50">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleSidebar}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-64 h-full bg-white shadow-2xl"
          >
            <SidebarContent />
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
