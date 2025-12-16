import React from 'react';
import RiskBadge from './RiskBadge';
import Button from '../ui/Button';
import { formatDateTime } from '../../utils/helpers';

const AlertTable = ({ alerts = [], onUpdateStatus }) => {
    return (
        <table className="w-full text-xs text-left border border-slate-800">
            <thead className="bg-slate-900 border-b border-slate-800">
                <tr>
                    <th className="px-2 py-2">Student</th>
                    <th className="px-2 py-2">Risk</th>
                    <th className="px-2 py-2">Source</th>
                    <th className="px-2 py-2">Created</th>
                    <th className="px-2 py-2">Status</th>
                    <th className="px-2 py-2">Actions</th>
                </tr>
            </thead>
            <tbody>
                {alerts.map((a) => (
                    <tr key={a.id || a._id}>
                        <td className="px-2 py-2">{a.studentName || 'Anonymous'}</td>
                        <td className="px-2 py-2">
                            <RiskBadge level={a.riskLevel} />
                        </td>
                        <td className="px-2 py-2">{a.source}</td>
                        <td className="px-2 py-2">
                            {formatDateTime(a.createdAt || a.date)}
                        </td>
                        <td className="px-2 py-2 capitalize">{a.status}</td>
                        <td className="px-2 py-2 space-x-1">
                            <Button
                                size="xs"
                                variant="outline"
                                onClick={() => onUpdateStatus(a._id, 'reviewed')}
                            >
                                Mark Reviewed
                            </Button>
                            <Button
                                size="xs"
                                variant="ghost"
                                onClick={() => onUpdateStatus(a._id, 'resolved')}
                            >
                                Resolve
                            </Button>
                        </td>
                    </tr>
                ))}
                {alerts.length === 0 && (
                    <tr>
                        <td colSpan={6} className="px-2 py-4 text-center text-slate-500">
                            No alerts yet.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default AlertTable;
