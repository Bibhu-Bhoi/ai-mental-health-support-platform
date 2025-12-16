import React from 'react';
import PageWrapper from '../../components/layout/PageWrapper';

const ContentManagementPage = () => {
    return (
        <PageWrapper>
            <h1 className="text-lg font-semibold mb-4">
                Content Management
            </h1>
            <p className="text-xs text-slate-400">
                Placeholder: admin can manage coping strategies, articles,
                resources, and FAQ content here.
            </p>
        </PageWrapper>
    );
};

export default ContentManagementPage;
