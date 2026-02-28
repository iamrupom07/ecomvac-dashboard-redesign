"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  Search,
  Mail,
  ArrowUpRight,
  MapPin,
  MousePointer2,
  Monitor,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

// --- MOCK DATA ---
const trendData = [
  { value: 20 },
  { value: 40 },
  { value: 35 },
  { value: 50 },
  { value: 45 },
  { value: 60 },
  { value: 55 },
  { value: 75 },
];

const sources = [
  {
    name: "Google Search",
    value: 45,
    count: "12.4k",
    icon: Search,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    name: "Direct",
    value: 30,
    count: "8.2k",
    icon: MousePointer2,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    name: "Social Media",
    value: 15,
    count: "4.1k",
    icon: Smartphone,
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    name: "Newsletter",
    value: 10,
    count: "2.8k",
    icon: Mail,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
];

const locations = [
  {
    name: "United States",
    value: 55,
    count: "15.2k",
    icon: MapPin,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    name: "Germany",
    value: 20,
    count: "5.4k",
    icon: MapPin,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    name: "United Kingdom",
    value: 15,
    count: "4.1k",
    icon: MapPin,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    name: "India",
    value: 10,
    count: "2.8k",
    icon: MapPin,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
  },
];

const TrafficSources = () => {
  const [activeTab, setActiveTab] = useState("source"); // 'source' or 'location'

  const currentList = activeTab === "source" ? sources : locations;

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full overflow-hidden">
      {/* 1. Modern Header with Tabs */}
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div>
          <h3 className="font-bold text-gray-900">Traffic Pulse</h3>
          <p className="text-xs text-gray-500 mt-0.5">Live acquisition data</p>
        </div>

        {/* Toggle Pills */}
        <div className="flex bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setActiveTab("source")}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
              activeTab === "source"
                ? "bg-gray-900 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Source
          </button>
          <button
            onClick={() => setActiveTab("location")}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
              activeTab === "location"
                ? "bg-gray-900 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Location
          </button>
        </div>
      </div>

      <div className="flex-1 p-5 space-y-6">
        {/* 2. Hero Metric + Sparkline */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">
              24.5k
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                <ArrowUpRight className="w-3 h-3" /> +12%
              </span>
              <span className="text-xs text-gray-400 font-medium">
                vs last month
              </span>
            </div>
          </div>

          {/* Sparkline */}
          <div className="h-12 w-24">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient
                    id="sparkGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fill="url(#sparkGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. The List (Background Bar Style) */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {currentList.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Background Progress Bar */}
                  <div className="absolute inset-0 bg-gray-50 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className={`h-full opacity-20 ${item.bg.replace("bg-", "bg-")}`}
                      style={{
                        backgroundColor: "currentColor",
                        color: item.color.replace("text-", ""),
                      }} // Hack for color matching
                    />
                  </div>

                  {/* Content Layer */}
                  <div className="relative flex items-center justify-between p-3 z-10">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-1.5 rounded-md bg-white border border-gray-100 shadow-sm ${item.color}`}
                      >
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-900">
                        {item.count}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium w-8 text-right">
                        {item.value}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4. Device Mini-Badges */}
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
          <span className="font-medium uppercase tracking-wide text-[10px]">
            Device Split
          </span>
          <div className="flex gap-3">
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-3 h-3" /> 65%
            </div>
            <div className="flex items-center gap-1.5">
              <Monitor className="w-3 h-3" /> 35%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficSources;
