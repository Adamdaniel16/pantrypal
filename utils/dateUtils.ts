
export const getDaysUntilExpiry = (expiryDate: string): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today to the start of the day
    
    // The date from input is treated as local timezone
    const expiry = new Date(expiryDate + 'T00:00:00');
    
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getExpiryStatusColor = (days: number): string => {
    if (days < 0) return 'bg-red-600 text-white';
    if (days <= 2) return 'bg-red-500 text-white';
    if (days <= 7) return 'bg-orange-400 text-gray-800';
    if (days <= 14) return 'bg-yellow-300 text-gray-800';
    return 'bg-green-200 text-green-800';
};

export const formatDate = (dateString: string): string => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};
