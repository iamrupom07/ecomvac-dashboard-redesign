"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// --- SIMULATED DYNAMIC DATA ---
const chartData = {
  "24h": [
    { name: "00:00", revenue: 120 },
    { name: "04:00", revenue: 340 },
    { name: "08:00", revenue: 180 },
    { name: "12:00", revenue: 950 },
    { name: "16:00", revenue: 1200 },
    { name: "20:00", revenue: 850 },
    { name: "23:59", revenue: 420 },
  ],
  "7d": [
    { name: "Mon", revenue: 4000 },
    { name: "Tue", revenue: 3000 },
    { name: "Wed", revenue: 2000 },
    { name: "Thu", revenue: 2780 },
    { name: "Fri", revenue: 1890 },
    { name: "Sat", revenue: 2390 },
    { name: "Sun", revenue: 3490 },
  ],
  "30d": [
    { name: "Week 1", revenue: 15000 },
    { name: "Week 2", revenue: 18200 },
    { name: "Week 3", revenue: 12400 },
    { name: "Week 4", revenue: 22100 },
  ],
  "90d": [
    { name: "Aug", revenue: 45000 },
    { name: "Sep", revenue: 52000 },
    { name: "Oct", revenue: 48000 },
  ],
};

const PerformanceChart = () => {
  const [activeRange, setActiveRange] = useState("7d");

  // Calculate total for the subtitle to make it look "alive"
  const currentTotal = chartData[activeRange].reduce(
    (acc, curr) => acc + curr.revenue,
    0,
  );

  return (
    <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        {/* Title Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-900">Performance</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl font-bold text-indigo-600">
              ${currentTotal.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500">
              revenue in this period
            </span>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex bg-gray-100 p-1 rounded-md self-start sm:self-center">
          {["24h", "7d", "30d", "90d"].map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-3 py-1 text-xs font-medium rounded transition-all duration-200 ${
                activeRange === range
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Chart Area */}
      <div className="h-[450px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData[activeRange]}
            margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f3f4f6"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              tickFormatter={(val) =>
                val >= 1000 ? `$${val / 1000}k` : `$${val}`
              }
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
              }}
              itemStyle={{ color: "#fff" }}
              formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#4f46e5"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRevenue)"
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
