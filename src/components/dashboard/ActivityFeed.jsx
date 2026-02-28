"use client";

import React from "react";
import { Bell, Star, UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";

const activities = [
  {
    id: 1,
    type: "review",
    text: "New 5-star review from Sarah",
    time: "2 mins ago",
    icon: Star,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 2,
    type: "user",
    text: "New customer registration: Mike T.",
    time: "15 mins ago",
    icon: UserPlus,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 3,
    type: "stock",
    text: "Low stock warning: Nike Air Max",
    time: "1 hour ago",
    icon: AlertCircle,
    color: "bg-red-100 text-red-600",
  },
  {
    id: 4,
    type: "order",
    text: "Order #921 completed successfully",
    time: "3 hours ago",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
];

const ActivityFeed = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-bold text-gray-900">Recent Activity</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <Bell className="w-4 h-4" />
        </button>
      </div>
      <div className="p-0">
        {activities.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-4 px-6 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
          >
            <div className={`p-2 rounded-full flex-shrink-0 ${item.color}`}>
              <item.icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">{item.text}</p>
              <p className="text-xs text-gray-400 mt-1">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg mt-auto">
        <button className="w-full text-center text-sm text-gray-500 font-medium hover:text-gray-700">
          View All Notifications
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;
