import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const AlertsList = ({ alerts = [] }) => {
    if (!alerts || alerts.length === 0) {
        return (
            <div className="text-center p-4 text-slate-500">
                <CheckCircle className="mx-auto h-8 w-8 text-green-500 mb-2" />
                No pending alerts
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start p-3 bg-red-50 rounded-lg border border-red-100">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                        <h4 className="font-medium text-red-900">{alert.studentName || 'Student'} - Priority: {alert.severity}</h4>
                        <p className="text-sm text-red-700 mt-1">{alert.reason || 'Flagged content detected'}</p>
                        <p className="text-xs text-red-500 mt-1">{alert.timestamp || 'Just now'}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AlertsList;
