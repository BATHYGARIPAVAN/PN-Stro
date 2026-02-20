
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

const teamMembers = [
    { 
        name: 'Pavan Bathygari', 
        role: 'Founder & CEO', 
        imageUrl: `https://i.pravatar.cc/150?u=pavan`,
        bio: 'Pavan leads the project curation and developer relations, ensuring the platform offers high-quality, relevant source code for the community.'
    },
];

// Icons for features
const CheckBadgeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>;
const ShieldCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 009 2.056c3.963 0 7.54-1.99 9.597-5.021a11.955 11.955 0 00-2.98-9.957z" /></svg>;
const ZapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const UserGroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;

const features = [
    {
        name: 'Verified Quality',
        description: 'Every project is reviewed by our team to ensure it meets our high standards for code quality and documentation.',
        icon: CheckBadgeIcon,
        color: 'text-green-600 bg-green-100'
    },
    {
        name: 'Secure Transactions',
        description: 'Your payments are processed securely through industry-leading gateways, protecting your financial data.',
        icon: ShieldCheckIcon,
        color: 'text-blue-600 bg-blue-100'
    },
    {
        name: 'Instant Access',
        description: 'Get your source code immediately after purchase and start building your next big idea right away.',
        icon: ZapIcon,
        color: 'text-yellow-600 bg-yellow-100'
    },
    {
        name: 'Dedicated Support',
        description: 'Join a community of creators and get support from sellers and our dedicated platform team.',
        icon: UserGroupIcon,
        color: 'text-purple-600 bg-purple-100'
    }
];

export const AboutPage: React.FC = () => {
    return (
        <div className="bg-[#F0F8FF] dark:bg-gray-900 text-gray-900 dark:text-white animate-fadeIn pb-20">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 bg-white dark:bg-gray-800 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Empowering</span>{' '}
                                    <span className="block text-primary-600 xl:inline bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600">Developers & Students</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    We provide high-quality, ready-to-use source code to help you build better, faster. Stop reinventing the wheel and start innovating.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link to="/projects">
                                            <Button size="lg" className="w-full">Explore Projects</Button>
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link to="/contact">
                                            <Button size="lg" variant="secondary" className="w-full">Contact Us</Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2850&q=80" alt="Team working" />
                </div>
            </div>

            {/* Our Mission Section */}
            <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Our Story</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        A Marketplace Built for Creators
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 mx-auto">
                        Founded in 2024, PN Project Store was born from a simple idea: stop wasting time on boilerplate code. We envision a community where developers share, discover, and build upon each other's work.
                    </p>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="bg-white dark:bg-gray-800 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Why Choose Us?</h2>
                    </div>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className={`flex items-center justify-center h-14 w-14 rounded-xl ${feature.color} mx-auto mb-6 shadow-sm`}>
                                    <feature.icon />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-3">{feature.name}</h3>
                                <p className="text-base text-gray-500 dark:text-gray-400 text-center leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Meet the Team Section */}
            <div className="py-16 sm:py-24">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Meet The Founder</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">The visionary behind PN Project Store.</p>
                    </div>
                    <div className="flex justify-center">
                        {teamMembers.map((member) => (
                            <div key={member.name} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 max-w-sm border border-gray-100 dark:border-gray-700">
                                <div className="h-32 bg-gradient-to-r from-primary-500 to-indigo-600"></div>
                                <div className="px-6 pb-8 relative text-center">
                                    <div className="relative -top-16 inline-block">
                                        <img className="h-32 w-32 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-md" src={member.imageUrl} alt={member.name} />
                                    </div>
                                    <div className="-mt-12">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                                        <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{member.role}</p>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{member.bio}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
