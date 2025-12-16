import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Mail, MoreHorizontal } from 'lucide-react';

// Mock data as this usually comes from a complex API
const MOCK_CASES = [
    { id: 1, name: "Alice Johnson", status: "Active", risk: "Moderate", lastContact: "2 days ago" },
    { id: 2, name: "Bob Smith", status: "Active", risk: "Low", lastContact: "1 week ago" },
    { id: 3, name: "Charlie Brown", status: "Improving", risk: "Low", lastContact: "3 days ago" },
    { id: 4, name: "Diana Prince", status: "Active", risk: "High", lastContact: "Yesterday" },
];

const StudentCases = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Student Cases</h1>
                    <p className="text-slate-600">Manage your assigned students and track their progress.</p>
                </div>
                <Button>Assign New Case</Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Student Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Risk Level</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Contact</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {MOCK_CASES.map((student) => (
                            <tr key={student.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{student.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                        {student.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${student.risk === 'High' ? 'bg-red-100 text-red-800' :
                                            student.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-blue-100 text-blue-800'
                                        }`}>
                                        {student.risk}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.lastContact}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <div className="flex justify-end gap-2">
                                        <button className="text-slate-400 hover:text-primary-600">
                                            <Mail className="h-5 w-5" />
                                        </button>
                                        <button className="text-slate-400 hover:text-slate-600">
                                            <MoreHorizontal className="h-5 w-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentCases;
