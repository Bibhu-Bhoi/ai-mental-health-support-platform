import React from 'react';

const Select = ({ label, error, children, ...props }) => {
    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-xs text-slate-300">{label}</label>
            )}
            <select
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500"
                {...props}
            >
                {children}
            </select>
            {error && (
                <p className="text-[11px] text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Select;
