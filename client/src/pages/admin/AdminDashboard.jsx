import React from 'react';
import PageWrapper from '../../components/layout/PageWrapper';
import StatsCard from '../../components/analytics/StatsCard';

const AdminDashboard = () => {
    const stats = {
        totalUsers: 0,
        totalStudents: 0,
        totalCounselors: 0
    };

    return (
        <PageWrapper>
            <h1 className="text-lg font-semibold mb-4">
                Admin Dashboard
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCard label="Total Users" value={stats.totalUsers} />
                <StatsCard label="Students" value={stats.totalStudents} />
                <StatsCard label="Counselors" value={stats.totalCounselors} />
            </div>
        </PageWrapper>
    );
};

export default AdminDashboard;
