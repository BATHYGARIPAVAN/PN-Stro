
import React, { useState } from 'react';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';

interface IconProps {
    className?: string;
}

const MailIcon: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const LocationMarkerIcon: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

export const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<Partial<typeof formData>>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        if (errors[id]) {
            setErrors(prev => ({...prev, [id]: undefined}));
        }
    };

    const validateForm = () => {
        const newErrors: Partial<typeof formData> = {};
        if (!formData.name.trim()) newErrors.name = 'Full name is required.';
        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'A valid email is required.';
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
        if (!formData.message.trim()) newErrors.message = 'Message cannot be empty.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            alert('Message sent! (mock action). Thank you for contacting us.');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }
    };

    return (
        <div className="animate-fadeIn pb-12">
            {/* Gradient Header */}
            <div className="bg-gradient-to-r from-primary-600 to-indigo-700 py-20 px-4 sm:px-6 lg:px-8 text-center text-white mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl drop-shadow-md">Get In Touch</h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-primary-100 font-medium">
                    Have a question or a proposal? We'd love to hear from you.
                </p>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Contact Form Card */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 relative top-[-4rem] lg:top-[-6rem]">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} noValidate className="space-y-6">
                            <FormInput label="Full Name" id="name" type="text" value={formData.name} onChange={handleInputChange} error={errors.name} required autoComplete="name" className="w-full" />
                            <FormInput label="Email Address" id="email" type="email" value={formData.email} onChange={handleInputChange} error={errors.email} required autoComplete="email" className="w-full" />
                            <FormInput label="Subject" id="subject" type="text" value={formData.subject} onChange={handleInputChange} error={errors.subject} required className="w-full" />
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className={`w-full bg-gray-50 dark:bg-gray-700 border ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-xl py-3 px-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm`}
                                    required
                                    placeholder="Tell us more about your inquiry..."
                                ></textarea>
                                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                            </div>
                            <Button type="submit" size="lg" className="w-full shadow-lg shadow-primary-500/30">
                                Send Message
                            </Button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8 lg:mt-8">
                        <div className="prose dark:prose-invert">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Let's Talk</h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400">
                                Whether you're looking for project support, have a partnership idea, or just want to say hi, our team is ready to answer all your questions.
                            </p>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700 space-y-6">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-4">
                                    <LocationMarkerIcon />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Our Office</h3>
                                    <p className="mt-1 text-slate-600 dark:text-slate-400">123 Code Lane, Tech District<br/>Dev City, DC 10101, USA</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mr-4">
                                    <PhoneIcon />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Phone</h3>
                                    <p className="mt-1 text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
                                    <p className="text-sm text-slate-500">Mon-Fri from 8am to 5pm.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mr-4">
                                    <MailIcon />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Email</h3>
                                    <p className="mt-1 text-slate-600 dark:text-slate-400">hello@pnprojectstore.com</p>
                                    <p className="text-sm text-slate-500">We usually reply within 24 hours.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
