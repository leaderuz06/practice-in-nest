// components/TableExample.tsx
import React from "react";

const TableExample: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Items Table</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Create
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2 font-semibold text-gray-700">Title</th>
              <th className="px-4 py-2 font-semibold text-gray-700">Description</th>
              <th className="px-4 py-2 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="px-4 py-2">First Item</td>
              <td className="px-4 py-2">This is the first description</td>
              <td className="px-4 py-2">
                <span className="px-2 py-1 text-sm bg-green-100 text-green-700 rounded">
                  Active
                </span>
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-4 py-2">Second Item</td>
              <td className="px-4 py-2">Another description goes here</td>
              <td className="px-4 py-2">
                <span className="px-2 py-1 text-sm bg-yellow-100 text-yellow-700 rounded">
                  Pending
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableExample;
