import React from 'react';
import useAlerts from '../../hooks/useAlerts';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const Alerts = () => {
    const { alerts, loading, resolveAlert } = useAlerts();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Critical Alerts</h1>
                <p className="text-slate-600">Manage and resolve high-risk flags from student interactions.</p>
            </div>

            {loading ? (
                <Loader />
            ) : alerts.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">All Clear</h3>
                    <p className="text-slate-500">There are no unresolved critical alerts.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {alerts.map((alert) => (
                        <Card key={alert.id} className="border-l-4 border-l-red-500">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="bg-red-100 p-2 rounded-lg">
                                        <AlertTriangle className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg">
                                            Alert for {alert.studentName || 'Unknown Student'}
                                        </h3>
                                        <p className="text-slate-500 text-sm">
                                            Detected on {format(new Date(alert.createdAt || Date.now()), 'MMM d, yyyy @ h:mm a')}
                                        </p>
                                        <div className="mt-2 text-slate-700 bg-slate-50 p-3 rounded-md border border-slate-200">
                                            <span className="font-semibold text-xs uppercase tracking-wide text-slate-500 block mb-1">Context</span>
                                            {alert.context || 'PHQ-9 Test indicated severe depression risk.'}
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => resolveAlert(alert.id)}
                                >
                                    Mark as Resolved
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Alerts;
