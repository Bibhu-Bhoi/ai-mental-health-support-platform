import React from 'react';
import PageWrapper from '../../components/layout/PageWrapper';

const UsersManagementPage = () => {
    return (
        <PageWrapper>
            <h1 className="text-lg font-semibold mb-4">
                Users Management
            </h1>
            <p className="text-xs text-slate-400">
                Placeholder: implement CRUD for users (students, counselors,
                admins) here.
            </p>
        </PageWrapper>
    );
};

export default UsersManagementPage;
