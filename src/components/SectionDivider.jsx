import React from 'react';

const SectionDivider = ({ label }) => {
  return (
    <div className="section-container my-10 flex items-center gap-4 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-slate-500">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700/70 to-transparent" />
      {label && (
        <span className="text-slate-400">
          {label}
        </span>
      )}
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700/70 to-transparent" />
    </div>
  );
};

export default SectionDivider;
