"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "2024-02-10", total: 0.98 },
  { name: "2024-02-11", total: 1.02 },
  { name: "2024-02-12", total: 1.0 },
  { name: "2024-02-13", total: 1.04 },
  { name: "2024-02-14", total: 1.0 },
  { name: "2024-02-15", total: 1.02 },
];

const OrderGraph = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Order Graph</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f1f5f9"
            />
            <XAxis
              dataKey="name"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#94a3b8" }}
            />
            <YAxis
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#94a3b8" }}
              domain={[0.94, 1.06]}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              }}
            />
            <Legend
              iconType="rect"
              align="center"
              verticalAlign="top"
              height={36}
            />
            <Line
              type="monotone"
              dataKey="total"
              name="Total Orders"
              stroke="#2dd4bf"
              strokeWidth={2}
              dot={{ r: 4, fill: "#2dd4bf" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OrderGraph;
