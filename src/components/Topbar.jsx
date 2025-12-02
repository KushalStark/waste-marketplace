import React from "react";

const Topbar = () => {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-4 md:px-6">
      <h1 className="text-lg md:text-xl font-semibold text-slate-800">
        Dashboard
      </h1>
      <div className="flex items-center gap-3">
        <span className="hidden md:inline text-sm text-slate-600">
          Hello, Kushal
        </span>
        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
          K
        </div>
      </div>
    </header>
  );
};

export default Topbar;
