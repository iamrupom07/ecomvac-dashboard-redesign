"use client";

import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import {
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  ArrowRight,
} from "lucide-react";

const data = [
  { name: "Delivered", value: 850, color: "#10b981", icon: CheckCircle2 }, // Emerald
  { name: "Processing", value: 120, color: "#3b82f6", icon: Truck }, // Blue
  { name: "Pending", value: 45, color: "#f59e0b", icon: Clock }, // Amber
  { name: "Returns", value: 25, color: "#ef4444", icon: XCircle }, // Red
];

// Calculate Total
const totalOrders = data.reduce((acc, curr) => acc + curr.value, 0);
const successRate = Math.round((data[0].value / totalOrders) * 100);

// Active Shape for Hover Effect (makes the slice slightly bigger)
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
    props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6} // Expands on hover
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const OrderStatus = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  // Determine what text to show in the center
  const centerLabel =
    activeIndex !== null ? data[activeIndex].name : "Total Orders";
  const centerValue =
    activeIndex !== null
      ? data[activeIndex].value
      : totalOrders.toLocaleString();
  const centerColor =
    activeIndex !== null ? data[activeIndex].color : "#111827"; // Black for total

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full">
      {/* 1. Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-900">Order Status</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time fulfillment tracking
          </p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex flex-col p-6 gap-6">
        {/* 2. Chart Section with DYNAMIC Center Stats */}
        <div className="flex items-center justify-center relative min-h-[180px]">
          <div className="h-48 w-48 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={80}
                  paddingAngle={5}
                  cornerRadius={6}
                  dataKey="value"
                  stroke="none"
                  onMouseEnter={onPieEnter}
                  onMouseLeave={onPieLeave}
                  className="cursor-pointer"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      className="transition-all duration-300 outline-none focus:outline-none"
                    />
                  ))}
                </Pie>
                {/* Note: Tooltip removed to prevent overlap. The center text now acts as the tooltip. */}
              </PieChart>
            </ResponsiveContainer>

            {/* Dynamic Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-all duration-200">
              <span
                className="text-3xl font-bold tracking-tight transition-colors duration-200"
                style={{
                  color: activeIndex !== null ? centerColor : "#111827",
                }}
              >
                {centerValue}
              </span>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1">
                {centerLabel}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Grid Stats (Interactive Legend) */}
        <div className="grid grid-cols-2 gap-3">
          {data.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIndex === idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`group flex flex-col p-3 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? "border-indigo-200 bg-indigo-50/50 shadow-sm"
                    : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`p-1.5 rounded-md ${
                      item.name === "Returns"
                        ? "bg-red-100 text-red-600"
                        : item.name === "Pending"
                          ? "bg-amber-100 text-amber-600"
                          : item.name === "Processing"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-emerald-100 text-emerald-600"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span
                    className={`text-xs font-semibold ${isActive ? "text-indigo-900" : "text-gray-500"}`}
                  >
                    {item.name}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-gray-900">
                    {item.value}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium">
                    ({Math.round((item.value / totalOrders) * 100)}%)
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-100 h-1 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-1 rounded-full transition-all duration-500"
                    style={{
                      width: `${(item.value / totalOrders) * 100}%`,
                      backgroundColor: item.color,
                      opacity: activeIndex !== null && !isActive ? 0.3 : 1, // Dim others on hover
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Footer Action */}
      <div className="p-4 border-t border-gray-200 bg-gray-50/50 rounded-b-lg mt-auto">
        <button className="w-full flex items-center justify-center gap-2 text-xs font-bold text-gray-600 uppercase tracking-wide hover:text-indigo-600 transition-colors group">
          Manage Orders{" "}
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default OrderStatus;
