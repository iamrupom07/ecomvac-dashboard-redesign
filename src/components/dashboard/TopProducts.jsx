"use client";

import React from "react";
import {
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  Trophy,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

const topProducts = [
  {
    id: 1,
    name: "Sony WH-1000XM5",
    category: "Electronics",
    price: "$348.00",
    sales: 1234,
    revenue: 429432,
    growth: 12.5,
    stock: 45,
    imageColor: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    name: "Nike Air Force 1",
    category: "Fashion",
    price: "$110.00",
    sales: 854,
    revenue: 93940,
    growth: 8.2,
    stock: 120,
    imageColor: "bg-orange-100 text-orange-600",
  },
  {
    id: 3,
    name: "Herman Miller Chair",
    category: "Furniture",
    price: "$1,250.00",
    sales: 642,
    revenue: 802500,
    growth: -2.4,
    stock: 12,
    imageColor: "bg-teal-100 text-teal-600",
  },
  {
    id: 4,
    name: "Logitech MX Master 3S",
    category: "Electronics",
    price: "$99.00",
    sales: 432,
    revenue: 42768,
    growth: 5.1,
    stock: 85,
    imageColor: "bg-purple-100 text-purple-600",
  },
  {
    id: 5,
    name: "Apple MacBook Air M2",
    category: "Electronics",
    price: "$1,199.00",
    sales: 512,
    revenue: 613088,
    growth: 9.7,
    stock: 30,
    imageColor: "bg-green-100 text-green-600",
  },
  {
    id: 6,
    name: "Adidas Ultraboost 22",
    category: "Fashion",
    price: "$180.00",
    sales: 740,
    revenue: 133200,
    growth: 6.4,
    stock: 95,
    imageColor: "bg-red-100 text-red-600",
  },
];

const TopProducts = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-900">Top Performers</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Best selling products this month
          </p>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">
                Sales
              </th>
              <th className="px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">
                Revenue
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {topProducts.map((product, index) => (
              <tr
                key={product.id}
                className="group hover:bg-gray-50/80 transition-colors"
              >
                {/* Product Column */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    {/* Rank Badge / Image */}
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${product.imageColor}`}
                      >
                        <ShoppingBag className="w-6 h-6" />
                      </div>

                      {/* Rank Medal */}
                      {index < 3 && (
                        <div
                          className={`absolute -top-2 -left-2 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${
                            index === 0
                              ? "bg-yellow-400"
                              : index === 1
                                ? "bg-gray-400"
                                : "bg-orange-400"
                          }`}
                        >
                          {index + 1}
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                        {product.category}
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        {product.price}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Sales Column */}
                <td className="px-6 py-4 text-right">
                  <p className="text-sm font-bold text-gray-900">
                    {product.sales.toLocaleString()}
                  </p>
                  <div
                    className={`inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full mt-1 ${
                      product.growth > 0
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {product.growth > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {Math.abs(product.growth)}%
                  </div>
                </td>

                {/* Revenue Column */}
                <td className="px-6 py-4 text-right">
                  <p className="text-sm font-bold text-gray-900">
                    ${product.revenue.toLocaleString()}
                  </p>

                  {/* Visual Bar */}
                  <div className="w-24 ml-auto h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        index === 0 ? "bg-indigo-600" : "bg-indigo-400"
                      }`}
                      style={{ width: `${(product.revenue / 850000) * 100}%` }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
        <button className="w-full flex items-center justify-center gap-2 text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors group">
          View All Products
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default TopProducts;
