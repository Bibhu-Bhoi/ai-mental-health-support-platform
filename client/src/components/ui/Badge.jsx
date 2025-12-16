import React from 'react';
import { classNames } from '../../utils/helpers';

const Badge = ({ children, variant = 'default' }) => {
    const color =
        variant === 'success'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : variant === 'danger'
                ? 'bg-red-500/20 text-red-300 border-red-500/40'
                : 'bg-slate-800 text-slate-100 border-slate-700';

    return (
        <span
            className={classNames(
                'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] border',
                color
            )}
        >
            {children}
        </span>
    );
};

export default Badge;
