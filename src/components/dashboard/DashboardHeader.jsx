"use client";

import React from "react";
import { Search, Plus, Calendar } from "lucide-react";

const DashboardHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 border border-gray-200 rounded-lg shadow-sm">
      {/* Title & Date */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <h1 className="text-xl font-bold text-gray-900">Overview</h1>
        <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Oct 24, 2024</span>
        </div>
      </div>

      {/* Search & Action */}
      <div className="flex items-center gap-2 mt-3 sm:mt-0 w-full sm:w-auto">
        <div className="relative flex-1 sm:flex-none">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search data..."
            className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 w-full focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors whitespace-nowrap">
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
