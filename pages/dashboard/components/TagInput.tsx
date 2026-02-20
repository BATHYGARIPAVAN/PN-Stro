import React, { useState, KeyboardEvent } from 'react';

interface TagInputProps {
    tags: string[];
    setTags: (tags: string[]) => void;
    label: string;
    id: string;
    placeholder?: string;
}

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);

export const TagInput: React.FC<TagInputProps> = ({ tags, setTags, label, id, placeholder }) => {
    const [inputValue, setInputValue] = useState('');

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && inputValue.trim() !== '') {
            e.preventDefault();
            if (!tags.includes(inputValue.trim())) {
                setTags([...tags, inputValue.trim()]);
            }
            setInputValue('');
        }
    };
    
    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
                {label}
            </label>
            <div className="flex flex-wrap items-center w-full bg-gray-700 border border-gray-600 rounded-md p-2">
                {tags.map((tag, index) => (
                    <div key={index} className="flex items-center bg-primary-600 text-white text-xs font-semibold mr-2 mb-1 px-2.5 py-1 rounded-full">
                        <span>{tag}</span>
                        <button type="button" onClick={() => removeTag(tag)} className="ml-1.5 -mr-1 p-0.5 rounded-full hover:bg-primary-700 focus:outline-none">
                           <XIcon/>
                        </button>
                    </div>
                ))}
                <input
                    id={id}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-grow bg-transparent text-white focus:outline-none p-1"
                    placeholder={placeholder || 'Add a tag and press Enter...'}
                />
            </div>
        </div>
    );
};
