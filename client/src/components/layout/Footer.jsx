import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 py-3 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} AI Mental Health & Emotional Support
            Platform. All rights reserved.
        </footer>
    );
};

export default Footer;
