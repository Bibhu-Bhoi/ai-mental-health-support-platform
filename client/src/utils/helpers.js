export const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString();
};

export const classNames = (...classes) =>
    classes.filter(Boolean).join(' ');
