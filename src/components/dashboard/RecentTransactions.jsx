"use client";

import React from "react";
import { Filter } from "lucide-react";

const transactions = [
  {
    id: "#TRX-9821",
    user: "Alex Morgan",
    img: "AM",
    date: "Oct 24, 2024",
    amount: "$1,200.50",
    status: "Success",
  },
  {
    id: "#TRX-9822",
    user: "Sarah Connor",
    img: "SC",
    date: "Oct 24, 2024",
    amount: "$850.00",
    status: "Pending",
  },
  {
    id: "#TRX-9823",
    user: "James Bond",
    img: "JB",
    date: "Oct 23, 2024",
    amount: "$3,400.00",
    status: "Success",
  },
  {
    id: "#TRX-9824",
    user: "Ethan Hunt",
    img: "EH",
    date: "Oct 23, 2024",
    amount: "$120.00",
    status: "Failed",
  },
  {
    id: "#TRX-9825",
    user: "John Wick",
    img: "JW",
    date: "Oct 22, 2024",
    amount: "$2,100.25",
    status: "Success",
  },
];

const RecentTransactions = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-bold text-gray-900">Recent Transactions</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <Filter className="w-4 h-4" />
        </button>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider font-semibold border-b border-gray-200">
              <th className="px-6 py-3">Transaction ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {transactions.map((trx, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-mono text-gray-500 text-xs">
                  {trx.id}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">
                      {trx.img}
                    </div>
                    <span className="font-medium text-gray-900">
                      {trx.user}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500">{trx.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {trx.amount}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                      trx.status === "Success"
                        ? "bg-green-100 text-green-700"
                        : trx.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {trx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg mt-auto">
        <button className="w-full text-center text-sm text-indigo-600 font-medium hover:underline">
          View All Transactions
        </button>
      </div>
    </div>
  );
};

export default RecentTransactions;
