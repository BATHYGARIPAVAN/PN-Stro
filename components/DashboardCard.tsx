
import React from 'react';

interface DashboardCardProps {
    title: string;
    value: string | number;
    icon: React.ReactElement;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg flex items-center border border-gray-200 dark:border-gray-700">
            <div className={`p-3 rounded-full bg-primary-500 text-white mr-4`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
        </div>
    );
};