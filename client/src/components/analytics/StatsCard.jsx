import React from 'react';
import clsx from 'clsx';
import { Activity } from 'lucide-react';

const StatsCard = ({ label, value, icon: Icon = Activity, color = 'indigo', trend }) => {
    const colorClasses = {
        indigo: 'bg-indigo-50 text-indigo-600',
        blue: 'bg-blue-50 text-blue-600',
        purple: 'bg-purple-50 text-purple-600',
        green: 'bg-green-50 text-green-600',
    };

    return (
        <div className="glass-card p-6 flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                {trend && (
                    <p className="text-xs text-green-600 font-medium mt-1 inline-flex items-center gap-1">
                        {trend}
                    </p>
                )}
            </div>
            <div className={clsx("p-3 rounded-xl", colorClasses[color] || colorClasses.indigo)}>
                <Icon size={24} />
            </div>
        </div>
    );
};

export default StatsCard;
