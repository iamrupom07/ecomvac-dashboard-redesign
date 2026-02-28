"use client";

import React from "react";
import {
  Menu,
  Search,
  Bell,
  Globe,
  ChevronDown,
  Maximize,
  Monitor,
} from "lucide-react";

const Topbar = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-20 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-6 py-3.5">
        {/* LEFT: Mobile Menu & Search */}
        <div className="flex items-center gap-4">
          {/* Mobile Hamburger */}
          <button
            onClick={toggleSidebar}
            className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 w-64 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* RIGHT: Actions & Profile */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* View Store Button */}
          <a
            href="#"
            target="_blank"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors border border-indigo-100"
          >
            <Globe className="w-4 h-4" />
            <span>Visit Store</span>
          </a>

          <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

          {/* Icons Group */}
          <div className="flex items-center gap-3">
            <button className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 hover:bg-gray-50 rounded-full hidden sm:block">
              <Maximize className="w-5 h-5" />
            </button>

            <button className="relative text-gray-400 hover:text-gray-600 transition-colors p-1.5 hover:bg-gray-50 rounded-full">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>

          {/* Profile Dropdown */}
          <div className="flex items-center gap-3 pl-3 sm:border-l sm:border-gray-200 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-800 leading-none">
                Admin User
              </p>
              <p className="text-[11px] text-gray-500 mt-1">Super Admin</p>
            </div>

            <div className="relative">
              <img
                src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff"
                alt="Admin"
                className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>

            <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors hidden sm:block" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
