"use client";
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [{ name: "Mobile", value: 100 }];
const COLORS = ["#f9a8d4"]; // Pink color from screenshot

const CategoryPie = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Best Sell Category
        </h3>
        <button className="w-8 h-8 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-white">
          {/* Play icon simulation */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      <div className="flex-1 relative min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={0}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend Overlay */}
        <div className="absolute top-0 right-0 flex items-center gap-2 text-xs text-gray-600">
          <div className="w-3 h-2 bg-[#f9a8d4]"></div>
          <span>Mobile</span>
        </div>
      </div>
    </div>
  );
};

export default CategoryPie;
