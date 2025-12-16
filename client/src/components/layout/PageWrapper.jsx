import React from 'react';
import Sidebar from './Sidebar';
import { motion } from 'framer-motion';

const PageWrapper = ({ children }) => {
    return (
        <div className="flex min-h-[calc(100vh-80px)]">
            <Sidebar />
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 overflow-x-hidden"
            >
                {children}
            </motion.main>
        </div>
    );
};

export default PageWrapper;
