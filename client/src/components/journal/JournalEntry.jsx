import React from 'react';
import { format } from 'date-fns';
import { Trash2, Edit2 } from 'lucide-react';
import Card from '../ui/Card';

const JournalEntry = ({ entry, onDelete, onEdit }) => {
    return (
        <Card className="hover:border-primary-200 transition-colors group">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className="font-medium text-slate-900">{entry.title || 'Untitled Entry'}</h4>
                    <span className="text-xs text-slate-500">{format(new Date(entry.createdAt), 'MMM d, yyyy • h:mm a')}</span>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {onEdit && (
                        <button onClick={() => onEdit(entry)} className="p-1.5 text-slate-400 hover:text-primary-600 rounded-md hover:bg-primary-50">
                            <Edit2 className="h-4 w-4" />
                        </button>
                    )}
                    {onDelete && (
                        <button onClick={() => onDelete(entry.id)} className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50">
                            <Trash2 className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>
            <p className="text-slate-600 text-sm whitespace-pre-line line-clamp-3">
                {entry.content}
            </p>
        </Card>
    );
};

export default JournalEntry;
