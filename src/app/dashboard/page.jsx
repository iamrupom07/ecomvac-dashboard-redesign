"use client";

import React from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsRow from "@/components/dashboard/StatsRow";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import TopProducts from "@/components/dashboard/TopProducts";
import OrderStatus from "@/components/dashboard/OrderStatus";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import StockOverview from "@/components/dashboard/StockOverview"; // <-- Import
import TrafficSources from "@/components/dashboard/TrafficSources";
import BangladeshMap from "@/components/dashboard/BangladeshMap";

const DashboardOverview = () => {
  return (
    <div className="w-full min-h-full space-y-4 pb-10">
      {/* 1. Top Header */}
      <DashboardHeader />

      {/* 2. Key Metrics Row */}
      <StatsRow />

      {/* 3. Main Chart & Order Status (Split 2/3 + 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-1">
          <OrderStatus />
        </div>
      </div>

      {/* 4. Transactions & Activity Feed (Split 2/3 + 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>

      {/* 5. Stock Overview & Top Products (Split 1/2 + 1/2) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BangladeshMap />
        </div>
        <div className="lg:col-span-1">
          {/* Another component like Traffic or Device */}
          <TrafficSources />
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
