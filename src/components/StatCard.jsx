import React from "react";

const StatCard = ({ label, value, subtitle }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-4 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      {subtitle && (
        <p className="text-xs text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default StatCard;
