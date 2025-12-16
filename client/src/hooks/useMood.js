import { useState, useEffect } from 'react';
import { analyticsService } from '../services/analyticsService';

const useMood = () => {
    const [moodData, setMoodData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMoods = async (range = 'week') => {
        setLoading(true);
        try {
            const data = await analyticsService.getMoodTrends(range);
            setMoodData(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch mood data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMoods();
    }, []);

    return { moodData, loading, error, fetchMoods };
};

export default useMood;
