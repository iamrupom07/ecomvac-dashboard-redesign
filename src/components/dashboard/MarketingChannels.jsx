"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

const channels = [
  { name: "Direct Traffic", value: 55, visits: "5.2k", color: "bg-indigo-600" },
  { name: "Social Media", value: 30, visits: "2.8k", color: "bg-pink-500" },
  { name: "Google Ads", value: 10, visits: "900", color: "bg-blue-500" },
  { name: "Email Campaigns", value: 5, visits: "450", color: "bg-orange-500" },
];

const MarketingChannels = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-bold text-gray-900">Acquisition Channels</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
      <div className="p-6 space-y-6">
        {channels.map((channel, idx) => (
          <div key={idx}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                {channel.name}
              </span>
              <span className="text-sm font-bold text-gray-900">
                {channel.visits}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${channel.color}`}
                style={{ width: `${channel.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketingChannels;
