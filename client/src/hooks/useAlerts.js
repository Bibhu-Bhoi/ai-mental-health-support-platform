import { useState, useEffect } from 'react';
import { alertsService } from '../services/alertsService';

const useAlerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [criticalCases, setCriticalCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAlerts = async () => {
        setLoading(true);
        try {
            const [alertsData, criticalData] = await Promise.all([
                alertsService.getAlerts(),
                alertsService.getCriticalCases()
            ]);
            setAlerts(alertsData);
            setCriticalCases(criticalData);
        } catch (err) {
            setError('Failed to load alerts');
        } finally {
            setLoading(false);
        }
    };

    const resolveAlert = async (id) => {
        try {
            await alertsService.resolveAlert(id);
            // Optimistic update
            setAlerts(prev => prev.filter(alert => alert.id !== id));
        } catch (err) {
            console.error('Failed to resolve alert', err);
        }
    };

    useEffect(() => {
        fetchAlerts();
    }, []);

    return { alerts, criticalCases, loading, error, fetchAlerts, resolveAlert };
};

export default useAlerts;
