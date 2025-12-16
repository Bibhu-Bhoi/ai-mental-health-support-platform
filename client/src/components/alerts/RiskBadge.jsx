import React from 'react';
import { classNames } from '../../utils/helpers';

const RiskBadge = ({ level = 'low' }) => {
    const color =
        level === 'high'
            ? 'bg-red-500 text-red-50'
            : level === 'medium'
                ? 'bg-amber-500 text-amber-50'
                : 'bg-emerald-500 text-emerald-50';

    return (
        <span
            className={classNames(
                'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] uppercase',
                color
            )}
        >
            {level} risk
        </span>
    );
};

export default RiskBadge;
