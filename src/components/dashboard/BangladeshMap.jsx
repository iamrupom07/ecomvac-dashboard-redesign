"use client";

import React, { useState } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { Maximize2, RefreshCw, TrendingUp, ShoppingBag } from "lucide-react";
import { BD_MAP_DATA } from "@/data/bd-map-paths";

const BangladeshMap = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);

  // Helper to determine fill color based on state
  const getFillColor = (region) => {
    if (hoveredRegion?.id === region.id) {
      return "#4f46e5"; // Indigo-600 (Hover)
    }
    // Simple heatmap logic based on orders
    if (region.orders > 20000) return "#1e1b4b"; // Indigo-950
    if (region.orders > 10000) return "#312e81"; // Indigo-900
    if (region.orders > 5000) return "#3730a3"; // Indigo-800
    if (region.orders > 4000) return "#4338ca"; // Indigo-700
    if (region.orders > 3000) return "#6366f1"; // Indigo-500
    return "#818cf8"; // Indigo-400 (Low)
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-[700px] w-full relative overflow-hidden">
      {/* 1. Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50 z-10">
        <div>
          <h3 className="font-bold text-gray-900">Regional Map</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Performance by Division
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 transition-colors"
            onClick={() => setHoveredRegion(null)}
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Map Container */}
      <div className="flex-1 bg-slate-50 relative flex items-center justify-center p-8">
        {/* The SVG - Using the exact ViewBox from your snippet */}
        <svg
          viewBox="0 0 437.80637 601.16034"
          className="w-full h-full max-h-[600px] drop-shadow-xl"
          style={{ overflow: "visible" }}
        >
          <g>
            {BD_MAP_DATA.map((region) => (
              <path
                key={region.id}
                d={region.path}
                fill={getFillColor(region)}
                stroke="#ffffff"
                strokeWidth="1.5"
                className="transition-all duration-300 ease-out cursor-pointer hover:filter hover:brightness-110"
                style={{
                  transform:
                    hoveredRegion?.id === region.id
                      ? "scale(1.01)"
                      : "scale(1)",
                  transformOrigin: "center",
                  zIndex: hoveredRegion?.id === region.id ? 50 : 1,
                }}
                onMouseEnter={() => setHoveredRegion(region)}
                onMouseLeave={() => setHoveredRegion(null)}
                data-tooltip-id="map-tooltip"
              />
            ))}
          </g>
        </svg>

        {/* 3. Tooltip */}
        <ReactTooltip
          id="map-tooltip"
          place="top"
          float
          className="!bg-gray-900 !text-white !opacity-100 !rounded-xl !p-0 !shadow-2xl !border !border-gray-700 z-50"
          offset={20}
        >
          {hoveredRegion && (
            <div className="p-4 min-w-[180px]">
              <div className="flex justify-between items-center mb-3 border-b border-gray-700 pb-2">
                <span className="font-bold text-base">
                  {hoveredRegion.name}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    hoveredRegion.growth > 0
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {hoveredRegion.growth > 0 ? "+" : ""}
                  {hoveredRegion.growth}%
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 flex items-center gap-1.5">
                    <ShoppingBag className="w-3 h-3" /> Orders
                  </span>
                  <span className="font-bold text-white">
                    {hoveredRegion.orders.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 flex items-center gap-1.5">
                    <TrendingUp className="w-3 h-3" /> Revenue
                  </span>
                  <span className="font-bold text-white">
                    ${(hoveredRegion.revenue / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>
            </div>
          )}
        </ReactTooltip>

        {/* 4. Legend Overlay */}
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-gray-200 shadow-sm text-xs">
          <div className="font-bold text-gray-800 mb-2 uppercase tracking-wider text-[10px]">
            Order Volume
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-[#1e1b4b]"></span>
              <span className="text-gray-600">High (&gt; 20k)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-[#4338ca]"></span>
              <span className="text-gray-600">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-[#818cf8]"></span>
              <span className="text-gray-600">Low</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BangladeshMap;
