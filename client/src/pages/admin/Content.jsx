import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Plus, FileText, Image, Video } from 'lucide-react';

const Content = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Content Management</h1>
                    <p className="text-slate-600">Manage resources, articles, and educational materials.</p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Content
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Mock Content Items */}
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow">
                        <div className="aspect-video bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                            {i % 3 === 0 ? <Video className="h-10 w-10 text-slate-300" /> :
                                i % 2 === 0 ? <Image className="h-10 w-10 text-slate-300" /> :
                                    <FileText className="h-10 w-10 text-slate-300" />}
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">Mental Health Resource {i}</h3>
                        <p className="text-slate-500 text-sm mb-4">A brief description of this resource...</p>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-400">Mar 10, 2024</span>
                            <button className="text-primary-600 font-medium hover:underline">Edit</button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Content;
