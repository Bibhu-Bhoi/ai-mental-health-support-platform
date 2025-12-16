import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JournalEditor from '../../components/journal/JournalEditor';
import { journalService } from '../../services/journalService';
import { Plus, Trash2, Search, Calendar, Edit2 } from 'lucide-react';

export default function Journal() {
    const navigate = useNavigate();
    const [entries, setEntries] = useState([]);
    const [editing, setEditing] = useState(null);
    const [showEditor, setShowEditor] = useState(false);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("recent");

    useEffect(() => {
        loadEntries();
    }, []);

    const loadEntries = async () => {
        try {
            setLoading(true);
            setLoading(true);
            const data = await journalService.getAllEntries();
            setEntries(data || []);
        } catch (error) {
            console.error("Failed to load entries:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (entryId) => {
        if (window.confirm("Delete this entry?")) {
            try {
                await journalService.deleteEntry(entryId);
                setEntries(entries.filter((e) => e.id !== entryId));
            } catch (error) {
                console.error("Failed to delete entry:", error);
            }
        }
    };

    const handleSave = () => {
        loadEntries();
        setShowEditor(false);
        setEditing(null);
    };

    const filteredEntries = entries.filter(
        (entry) =>
            entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            entry.content.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const sortedEntries = [...filteredEntries].sort((a, b) => {
        if (sortBy === "recent") return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
        return 0;
    });

    const moodColors = {
        excellent: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
        good: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
        okay: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
        bad: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
        terrible: "bg-red-500/20 text-red-300 border border-red-500/30",
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-8 border border-white/10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-2">Journal</h1>
                    <p className="text-slate-300">Record your thoughts, feelings, and reflections</p>
                </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center md:justify-between">
                <div className="flex-1 w-full md:max-w-sm relative">
                    <Search size={18} className="absolute left-3 top-3 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search entries..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
                    >
                        <option value="recent">Most Recent</option>
                        <option value="oldest">Oldest First</option>
                    </select>

                    <button
                        onClick={() => {
                            setEditing(null);
                            setShowEditor(true);
                        }}
                        className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-all flex items-center gap-2 whitespace-nowrap shadow-lg shadow-emerald-600/20"
                    >
                        <Plus size={20} />
                        New Entry
                    </button>
                </div>
            </div>

            {/* Journal Editor Modal */}
            {showEditor && (
                <JournalEditor
                    entry={editing}
                    onSave={handleSave}
                    onCancel={() => {
                        setShowEditor(false);
                        setEditing(null);
                    }}
                />
            )}

            {/* Entries Grid */}
            {loading ? (
                <div className="text-center py-12">
                    <p className="text-slate-400">Loading your journal entries...</p>
                </div>
            ) : sortedEntries.length === 0 ? (
                <div className="glass-panel rounded-xl p-12 text-center border-dashed border-slate-700">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen size={32} className="text-slate-500" />
                    </div>
                    <p className="text-lg font-medium text-white mb-2">No journal entries yet</p>
                    <p className="text-slate-400 mb-6">Start writing to record your thoughts and feelings</p>
                    <button
                        onClick={() => {
                            setEditing(null);
                            setShowEditor(true);
                        }}
                        className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors inline-flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Write Your First Entry
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedEntries.map((entry) => (
                        <div key={entry.id} className="glass-card rounded-xl p-6 h-full flex flex-col group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none transition-opacity opacity-0 group-hover:opacity-100" />

                            <div className="mb-4 flex items-start justify-between relative z-10">
                                <h3 className="text-lg font-bold text-white flex-1 line-clamp-2 pr-2 leading-tight">{entry.title}</h3>
                                {entry.mood && (
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${moodColors[entry.mood] || moodColors.good}`}>
                                        {entry.mood}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 font-medium uppercase tracking-wide">
                                <Calendar size={14} />
                                <span>{new Date(entry.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>

                            <p className="text-sm text-slate-300 line-clamp-4 mb-6 flex-1 leading-relaxed border-t border-slate-700/50 pt-4">
                                {entry.content}
                            </p>

                            <div className="flex gap-2 justify-end pt-4 border-t border-slate-700/50 mt-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => {
                                        setEditing(entry);
                                        setShowEditor(true);
                                    }}
                                    className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                                    title="Edit"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(entry.id)}
                                    className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
