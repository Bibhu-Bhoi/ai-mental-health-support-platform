import React from 'react';

const LineChart = ({ data = [] }) => {
    return (
        <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-2">Line Chart</h3>
            <p className="text-xs text-slate-500">
                Chart placeholder — integrate an actual line chart library later.
            </p>
            <pre className="mt-2 text-[10px] text-slate-500 max-h-40 overflow-auto">
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
};

export default LineChart;
