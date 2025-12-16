import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, className, ...props }) => {
    return (
        <div className={twMerge('bg-white rounded-xl shadow-sm border border-slate-100 p-6', className)} {...props}>
            {children}
        </div>
    );
};

export default Card;
