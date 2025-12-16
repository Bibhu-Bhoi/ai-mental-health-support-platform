import React from 'react';
import { ArrowRight } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const TestCard = ({ title, description, duration, onStart }) => {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 mb-4 text-sm h-10 line-clamp-2">{description}</p>
            <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">{duration}</span>
                <Button size="sm" onClick={onStart}>
                    Start <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </Card>
    );
};

export default TestCard;
