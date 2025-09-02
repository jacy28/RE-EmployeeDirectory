import React, { Component } from "react";

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="bg-white shadow-lg border rounded-xl p-6 w-72 flex flex-col items-center">
        <h2 className="text-xl font-bold text-indigo-700">{name}</h2>
        <p className="text-gray-600">{designation}</p>
        <p className="text-sm text-gray-500 mb-2">{department}</p>

        {/* Active Status */}
        {isActive ? (
          <p className="text-green-600 font-semibold">Available ✅</p>
        ) : (
          <p className="text-red-500 font-semibold">Not Available ❌</p>
        )}

        {/* Promote Button */}
        <button
          onClick={onPromote}
          className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Promote
        </button>
      </div>
    );
  }
}

export default EmployeeCard;
