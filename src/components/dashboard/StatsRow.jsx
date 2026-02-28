"use client";

import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
} from "lucide-react";

const StatCard = ({ title, value, subValue, trend, icon: Icon }) => (
  <div className="bg-white p-5 border-r border-gray-200 last:border-r-0 first:rounded-l-lg last:rounded-r-lg flex-1 min-w-[200px]">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 bg-gray-50 rounded-md">
        <Icon className="w-5 h-5 text-gray-600" />
      </div>
      <span
        className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded ${
          trend === "up"
            ? "text-green-700 bg-green-50"
            : "text-red-700 bg-red-50"
        }`}
      >
        {trend === "up" ? (
          <ArrowUpRight className="w-3 h-3 mr-1" />
        ) : (
          <ArrowDownRight className="w-3 h-3 mr-1" />
        )}
        {subValue}
      </span>
    </div>
    <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider">
      {title}
    </h3>
    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
  </div>
);

const StatsRow = () => {
  return (
    <div className="flex flex-wrap bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <StatCard
        title="Total Revenue"
        value="$54,239.00"
        subValue="12.5%"
        trend="up"
        icon={DollarSign}
      />
      <StatCard
        title="Total Orders"
        value="1,253"
        subValue="8.2%"
        trend="up"
        icon={ShoppingCart}
      />
      <StatCard
        title="New Customers"
        value="342"
        subValue="2.1%"
        trend="down"
        icon={Users}
      />
      <StatCard
        title="Inventory"
        value="1,430"
        subValue="Low Stock: 12"
        trend="up"
        icon={Package}
      />
    </div>
  );
};

export default StatsRow;
