
import React, { ReactNode } from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    id: string;
    error?: string;
    children?: ReactNode;
    className?: string;
}

export const FormInput: React.FC<FormInputProps> = ({ label, id, error, children, className, ...props }) => (
    <div className={className}>
        <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-0.5">
            {label}
        </label>
        <div className="relative group">
            <input
                id={id}
                name={id}
                className={`w-full bg-white dark:bg-slate-900 border-2 ${error ? 'border-red-500/50' : 'border-slate-200 dark:border-slate-800'} rounded-xl py-3 px-4 text-slate-900 dark:text-white text-sm transition-all focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary placeholder:text-slate-400 ${children ? 'pr-12' : ''}`}
                {...props}
            />
            {children && (
                <div className="absolute inset-y-0 right-3 flex items-center">
                    {children}
                </div>
            )}
        </div>
        {error && <p className="text-red-500 text-xs font-medium mt-1.5 ml-0.5">{error}</p>}
    </div>
);
