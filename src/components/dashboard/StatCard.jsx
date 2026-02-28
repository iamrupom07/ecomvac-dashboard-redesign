import React from "react";

const StatCard = ({ title, value, subText, colorClass }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm p-5 border-t-4 ${colorClass}`}
    >
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-xs text-gray-400">{subText}</div>
    </div>
  );
};

export default StatCard;
