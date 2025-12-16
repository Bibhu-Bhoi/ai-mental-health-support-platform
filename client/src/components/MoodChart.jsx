import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import apiClient from '../services/apiClient';

const MoodChart = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMoods = async () => {
            try {
                // Use apiClient to handle auth and correct base URL (localhost:4000/api)
                const res = await apiClient.get('/mood');

                // Robustly handle response data structure
                const rawData = res.data?.data;

                if (Array.isArray(rawData)) {
                    const chartData = rawData.map(log => ({
                        date: log.createdAt ? new Date(log.createdAt).toLocaleDateString() : 'Unknown',
                        score: log.score ? (log.score * 100).toFixed(0) : 0,
                        emotion: log.emotion || 'Unknown'
                    }));
                    setData(chartData);
                } else {
                    // Safe fallback if data is missing or not an array
                    setData([]);
                }
            } catch (err) {
                console.error('Error fetching mood history:', err);
                // Safe fallback on error
                setData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMoods();
    }, []);

    if (loading) {
        return <div className="h-64 flex items-center justify-center text-slate-400">Loading mood data...</div>;
    }

    if (data.length === 0) {
        return <div className="text-gray-500 text-center py-4">No mood data available yet. Start chatting!</div>;
    }

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#8884d8" activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MoodChart;
