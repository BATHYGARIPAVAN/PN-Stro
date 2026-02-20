
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../../services/api';
import { Order } from '../../../types';
import { Loader } from '../../../components/Loader';
import { Button } from '../../../components/Button';
import { BackButton } from '../../../components/BackButton';

const PrinterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;

export const InvoicePage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isExporting, setIsExporting] = useState(false);

    useEffect(() => {
        const fetchOrder = async () => {
            if (!orderId) return;
            setIsLoading(true);
            try {
                const allOrders = await api.getAllOrdersForAdmin();
                const foundOrder = allOrders.find(o => o.id === orderId);
                if (foundOrder) {
                    setOrder(foundOrder);
                    // Dynamically set document title for professional PDF filename
                    const cleanTitle = foundOrder.id.toUpperCase().split('-')[1] || foundOrder.id.toUpperCase();
                    document.title = `INV-${cleanTitle}-PN-Store`;
                }
            } catch (error) {
                console.error("Failed to fetch order for invoice", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrder();

        // Restore original title on unmount
        return () => {
            document.title = 'PN Project Store';
        };
    }, [orderId]);

    const handlePrint = () => {
        window.print();
    };

    const handleSaveAsPDF = () => {
        setIsExporting(true);
        // Simulate a generation delay for better UX
        setTimeout(() => {
            window.print();
            setIsExporting(false);
        }, 800);
    };

    if (isLoading) return <Loader text="Generating secure invoice..." />;

    if (!order) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">Invoice Not Found</h2>
                <p className="text-slate-500 mb-8">We couldn't retrieve the record for this transaction.</p>
                <BackButton to="/buyer/projects" />
            </div>
        );
    }

    const subtotal = order.price;
    const tax = subtotal * 0.18; 
    const total = subtotal + tax;

    return (
        <div className="max-w-4xl mx-auto pb-20 animate-fadeIn relative">
            {/* Global Print Styles Injection */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    @page { size: A4; margin: 0mm; }
                    body { background: white !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    .print\\:hidden { display: none !important; }
                    .invoice-paper { 
                        box-shadow: none !important; 
                        border: none !important; 
                        padding: 0 !important; 
                        margin: 0 !important; 
                        width: 100vw !important; 
                        height: 100vh !important;
                        border-radius: 0 !important;
                    }
                    .invoice-content { 
                        padding: 20mm !important; 
                        height: 100% !important;
                        display: flex !important;
                        flex-direction: column !important;
                    }
                    .print-signature {
                        display: block !important;
                    }
                }
            `}} />

            {/* Action Bar - Hidden in Print */}
            <div className="print:hidden flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-3">
                    <BackButton to="/buyer/projects" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Center</span>
                </div>
                <div className="flex gap-2">
                    <Button onClick={handlePrint} variant="secondary" size="sm" className="h-11 px-6 !rounded-xl gap-2 whitespace-nowrap">
                        <PrinterIcon /> <span>Print Invoice</span>
                    </Button>
                    <Button onClick={handleSaveAsPDF} variant="primary" loading={isExporting} size="sm" className="h-11 px-6 !rounded-xl gap-2 whitespace-nowrap">
                        <DownloadIcon /> <span>{isExporting ? 'Generating PDF...' : 'Save as PDF'}</span>
                    </Button>
                </div>
            </div>

            {/* Actual Invoice Paper */}
            <div className="invoice-paper bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden relative">
                {/* Branding Header Strip */}
                <div className="h-3 bg-indigo-600 w-full"></div>
                
                <div className="invoice-content p-12 sm:p-20">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center overflow-hidden shadow-xl shadow-indigo-600/5">
                                    <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" alt="Logo" className="h-full w-full object-cover" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">PN <span className="text-indigo-600">Store</span></span>
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1.5">Asset Marketplace</span>
                                </div>
                            </div>
                            
                            <div className="space-y-1 text-sm text-slate-500 font-medium">
                                <p className="font-black text-slate-900 dark:text-white mb-2 uppercase text-[10px] tracking-widest">Official Merchant</p>
                                <p>123 Developer Lane, Suite 404</p>
                                <p>Tech District, Mumbai 400001</p>
                                <p>billing@pnprojectstore.com</p>
                            </div>
                        </div>

                        <div className="text-right space-y-2">
                            <h1 className="text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">Invoice</h1>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoice Identifier</p>
                                <p className="text-lg font-black text-indigo-600">#INV-{order.id.toUpperCase().split('-')[1] || order.id.toUpperCase()}</p>
                            </div>
                            <div className="space-y-1 pt-4">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction Date</p>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">
                                    {new Date(order.orderDate).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 py-10 border-y border-slate-100 dark:border-slate-800">
                        <div>
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Acquisition By</h3>
                            <div className="space-y-1">
                                <p className="text-xl font-black text-slate-900 dark:text-white">{order.buyerName}</p>
                                <p className="text-sm text-slate-500 font-medium">{order.buyerId.startsWith('guest') ? 'Guest Licensee' : 'Platform Architect'}</p>
                            </div>
                        </div>
                        <div className="md:text-right">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Payment Verification</h3>
                            <div className="space-y-1">
                                <p className="text-sm font-black text-slate-900 dark:text-white">{order.paymentMethod}</p>
                                <p className="text-xs text-emerald-600 font-black uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 inline-block px-3 py-1 rounded-full">Transaction Settled</p>
                            </div>
                        </div>
                    </div>

                    {/* Ledger Table */}
                    <div className="mb-16 flex-grow">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 dark:border-slate-800">
                                    <th className="pb-4 font-black">Asset Description & Specification</th>
                                    <th className="pb-4 text-right font-black">Qty</th>
                                    <th className="pb-4 text-right font-black">License Cost</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                                <tr>
                                    <td className="py-8">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-lg font-black text-slate-900 dark:text-white">{order.projectTitle}</span>
                                            <span className="text-xs text-slate-400 font-medium">Standard Developer License • SKU: {order.projectId}</span>
                                            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-2">Architect: {order.sellerName}</span>
                                        </div>
                                    </td>
                                    <td className="py-8 text-right text-sm font-bold text-slate-500 font-mono">01</td>
                                    <td className="py-8 text-right text-lg font-black text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Totals Section */}
                    <div className="flex justify-end mb-20">
                        <div className="w-full sm:w-80 space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Net License Fees</span>
                                <span className="font-bold text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Tax Contribution (GST 18%)</span>
                                <span className="font-bold text-slate-900 dark:text-white">₹{tax.toLocaleString()}</span>
                            </div>
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-6"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Total Settleable</span>
                                <span className="text-3xl font-black text-indigo-600">₹{total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Print-only Authenticity Seal */}
                    <div className="hidden print-signature absolute bottom-24 right-20 pointer-events-none opacity-20 transform rotate-12">
                        <div className="border-4 border-emerald-600 rounded-full w-32 h-32 flex flex-col items-center justify-center p-2">
                            <div className="text-[8px] font-black text-emerald-700 uppercase tracking-tighter">Verified by</div>
                            <div className="text-sm font-black text-emerald-800 uppercase tracking-widest">PN STORE</div>
                            <div className="text-[8px] font-bold text-emerald-700">Digital Authenticity</div>
                        </div>
                    </div>

                    {/* Footer / Legal */}
                    <div className="pt-10 border-t border-slate-50 dark:border-slate-800 text-center mt-auto">
                        <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em] leading-relaxed">
                            This is a computer-generated license receipt. No physical signature required.<br/>
                            Licensing terms are governed by the PN Project Store Terms of Service.
                        </p>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mt-8">pnprojectstore.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
