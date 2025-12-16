import React, { useState, useEffect } from 'react';
import { X, Save, Loader } from 'lucide-react';
import { journalService } from '../../services/journalService';
import toast from 'react-hot-toast';

const JournalEditor = ({ entry, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [mood, setMood] = useState('good');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (entry) {
            setTitle(entry.title || '');
            setContent(entry.content || '');
            setMood(entry.mood || 'good');
        }
    }, [entry]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = { title, content, mood };
            if (entry) {
                await journalService.updateEntry(entry.id, data);
                toast.success('Entry updated');
            } else {
                await journalService.createEntry(data);
                toast.success('Entry created');
            }
            onSave();
        } catch (error) {
            console.error(error);
            toast.error('Failed to save entry');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="glass-panel w-full max-w-2xl overflow-hidden shadow-2xl rounded-2xl border border-slate-700 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-6 border-b border-slate-700/50">
                    <h2 className="text-xl font-bold text-white tracking-tight">
                        {entry ? 'Edit Entry' : 'New Journal Entry'}
                    </h2>
                    <button onClick={onCancel} className="text-slate-400 hover:text-white transition-colors p-1 hover:bg-slate-700/50 rounded-lg">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <input
                            type="text"
                            placeholder="Title of your entry..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full text-2xl font-bold placeholder:font-normal bg-transparent border-none focus:ring-0 p-0 placeholder:text-slate-600 text-white"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">How are you feeling?</label>
                        <div className="flex flex-wrap gap-2">
                            {['excellent', 'good', 'okay', 'bad', 'terrible'].map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    onClick={() => setMood(m)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all border ${mood === m
                                        ? 'bg-emerald-500 text-white border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-slate-200'
                                        }`}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[200px] bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 focus-within:border-slate-600 transition-colors">
                        <textarea
                            placeholder="Write your thoughts here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full h-full min-h-[300px] resize-none bg-transparent border-0 focus:ring-0 p-0 text-slate-300 leading-relaxed placeholder:text-slate-600"
                            required
                        />
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-700/50 gap-3">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-2 rounded-lg hover:brightness-110 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/20 font-medium"
                        >
                            {isSubmitting ? <Loader size={18} className="animate-spin" /> : <Save size={18} />}
                            {entry ? 'Update Entry' : 'Save Entry'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default JournalEditor;
