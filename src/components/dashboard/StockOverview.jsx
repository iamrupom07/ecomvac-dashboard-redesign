"use client";

import React from "react";
import {
  Package,
  AlertTriangle,
  RefreshCcw,
  ArrowRight,
  TrendingDown,
  Box,
} from "lucide-react";

// --- MOCK DATA ---
const categories = [
  { name: "Electronics", percentage: 45, color: "bg-indigo-500" },
  { name: "Fashion", percentage: 25, color: "bg-rose-500" },
  { name: "Home", percentage: 20, color: "bg-amber-500" },
  { name: "Other", percentage: 10, color: "bg-slate-300" },
];

const lowStockItems = [
  {
    id: 1,
    name: "Sony WH-1000XM5",
    sku: "SN-402",
    stock: 2,
    minStock: 20,
    burnRate: "4/day",
    daysLeft: "< 1 day",
    status: "Critical",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 2,
    name: "Nike Air Jordan 1",
    sku: "NK-001",
    stock: 5,
    minStock: 25,
    burnRate: "2/day",
    daysLeft: "2 days",
    status: "Low",
    image:
      "https://images.unsplash.com/photo-1513373979572-c2b3e89926b0?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 3,
    name: "MacBook Pro M2",
    sku: "AP-992",
    stock: 0,
    minStock: 10,
    burnRate: "1/day",
    daysLeft: "0 days",
    status: "Out of Stock",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=100&q=80",
  },
];

const StockOverview = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full overflow-hidden">
      {/* 1. Header with Aggregate Stats */}
      <div className="p-6 border-b border-gray-100 bg-gray-50/50">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-bold text-gray-900">Inventory Health</h3>
            <p className="text-xs text-gray-500 mt-1">
              Real-time stock alerts & valuation
            </p>
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 shadow-sm transition-all">
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
              Total Value
            </p>
            <p className="text-lg font-bold text-gray-900">$142,500</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
              Total Items
            </p>
            <p className="text-lg font-bold text-gray-900">
              1,240{" "}
              <span className="text-gray-400 text-xs font-normal">units</span>
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 space-y-8">
        {/* 2. Visual Distribution (Segmented Bar) */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">
              Category Split
            </h4>
            <span className="text-xs text-gray-500">100% Total</span>
          </div>

          {/* The Bar */}
          <div className="flex h-3 w-full rounded-full overflow-hidden">
            {categories.map((cat, i) => (
              <div
                key={i}
                className={`${cat.color} hover:opacity-90 transition-opacity cursor-pointer`}
                style={{ width: `${cat.percentage}%` }}
                title={`${cat.name}: ${cat.percentage}%`}
              ></div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-3">
            {categories.map((cat, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${cat.color}`}></span>
                <span className="text-[11px] font-medium text-gray-600">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Actionable Low Stock List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
              Critical Attention
            </h4>
            <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold">
              3 Items
            </span>
          </div>

          <div className="space-y-3">
            {lowStockItems.map((item) => (
              <div
                key={item.id}
                className={`group flex items-center p-3 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all bg-white relative overflow-hidden`}
              >
                {/* Severity Color Bar Left */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    item.status === "Out of Stock"
                      ? "bg-red-500"
                      : item.status === "Critical"
                        ? "bg-orange-500"
                        : "bg-yellow-500"
                  }`}
                ></div>

                {/* Product Image */}
                <div className="w-10 h-10 rounded-md bg-gray-100 overflow-hidden ml-2 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h5 className="text-sm font-bold text-gray-900 truncate">
                      {item.name}
                    </h5>
                    <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        item.status === "Out of Stock"
                          ? "text-red-600 bg-red-50"
                          : item.status === "Critical"
                            ? "text-orange-600 bg-orange-50"
                            : "text-yellow-600 bg-yellow-50"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1 font-medium text-gray-700">
                      <Box className="w-3 h-3" /> {item.stock} left
                    </span>
                    <span className="w-px h-3 bg-gray-300"></span>
                    <span className="flex items-center gap-1 text-red-500 font-medium">
                      <TrendingDown className="w-3 h-3" /> {item.daysLeft}
                    </span>
                  </div>
                </div>

                {/* Action Button (Visible on Hover/Always on mobile) */}
                <button
                  className="ml-2 p-1.5 text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                  title="Restock Now"
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50/50 mt-auto">
        <button className="w-full flex items-center justify-center gap-2 text-xs font-bold text-gray-600 uppercase tracking-wide hover:text-indigo-600 transition-colors">
          Full Inventory Report <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default StockOverview;
