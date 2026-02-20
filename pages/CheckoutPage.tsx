
import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/Button';
import { Link, useNavigate } from 'react-router-dom';
import { FormInput } from '../components/FormInput';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';


export const CheckoutPage: React.FC = () => {
    const { state, dispatch } = useCart();
    const { items } = state;
    const navigate = useNavigate();
    const { user } = useAuth();

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [upiId, setUpiId] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        country: 'India',
        zip: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    const [errors, setErrors] = useState<Partial<typeof formData & { upiId?: string }>>({});

    const subtotal = items.reduce((sum, item) => sum + item.project.price * item.quantity, 0);
    const gst = subtotal * 0.18; // 18% GST
    const total = subtotal + gst;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        if (errors[id]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[id];
                return newErrors;
            });
        }
    };
    
    const validateForm = () => {
        const newErrors: Partial<typeof formData & { upiId?: string }> = {};
        if (!formData.name.trim()) newErrors.name = 'Full name is required.';
        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'A valid email is required.';
        if (!formData.zip.trim()) newErrors.zip = 'ZIP / Postal code is required.';

        if (paymentMethod === 'card') {
            if (!formData.cardNumber || !/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'A valid 16-digit card number is required.';
            if (!formData.expiry || !/^(0[1-9]|1[0-2])\s*\/\s*([0-9]{2})$/.test(formData.expiry)) newErrors.expiry = 'Expiry date must be in MM/YY format.';
            if (!formData.cvc || !/^\d{3,4}$/.test(formData.cvc)) newErrors.cvc = 'A valid CVC is required.';
        } else if (paymentMethod === 'upi') {
            if (!upiId || !/^[\w.-]+@[\w.-]+$/.test(upiId)) newErrors.upiId = 'Please enter a valid UPI ID (e.g., yourname@okbank).';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        setIsProcessing(true);

        try {
            // Create an order for each item in the cart
            for (const item of items) {
                await api.createOrder({
                    projectId: item.project.id,
                    projectTitle: item.project.title,
                    buyerId: user?.id || `guest-${Date.now()}`,
                    buyerName: formData.name,
                    sellerName: item.project.seller.name,
                    price: item.project.price,
                    paymentMethod: paymentMethod === 'card' ? 'Card' : paymentMethod === 'upi' ? 'UPI' : 'Net Banking',
                });
            }

            dispatch({ type: 'CLEAR_CART' });
            alert('Order placed successfully! Thank you for your purchase.');
            
            // Redirect based on user status
            if (user && user.role === 'buyer') {
                navigate('/buyer/projects');
            } else {
                navigate('/');
            }
        } catch (error) {
            console.error("Order processing failed", error);
            alert("There was an issue processing your order. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };
    
     if (items.length === 0) {
        return (
            <div className="text-center py-20 max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold">Your cart is empty</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">You can't proceed to checkout without any items. Let's find a project for you.</p>
                <Link to="/projects" className="mt-6 inline-block">
                    <Button>Browse Projects</Button>
                </Link>
            </div>
        )
    }


    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                 <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">Checkout</h1>
                 <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Complete your purchase by providing the details below.</p>
            </div>
           <form onSubmit={handlePlaceOrder} noValidate>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                    {/* Left/Main Column: Billing & Payment */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Billing Info */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">Billing Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <FormInput label="Full Name" id="name" type="text" value={formData.name} onChange={handleInputChange} error={errors.name} required autoComplete="name"/>
                                </div>
                                <div className="md:col-span-2">
                                    <FormInput label="Email Address" id="email" type="email" value={formData.email} onChange={handleInputChange} error={errors.email} required autoComplete="email"/>
                                </div>
                                <div>
                                     <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label>
                                     <select id="country" name="country" value={formData.country} onChange={handleInputChange} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" autoComplete="country-name">
                                         <option>India</option>
                                         <option>United States</option>
                                         <option>United Kingdom</option>
                                     </select>
                                </div>
                                <div>
                                    <FormInput label="ZIP / Postal Code" id="zip" type="text" value={formData.zip} onChange={handleInputChange} error={errors.zip} required autoComplete="postal-code" />
                                </div>
                            </div>
                        </div>

                        {/* Payment Details */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">Payment Method</h2>
                             <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className={`flex-1 p-3 border rounded-lg cursor-pointer text-center ${paymentMethod === 'card' ? 'bg-primary-50 dark:bg-primary-600/20 border-primary-500' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'}`} onClick={() => setPaymentMethod('card')}>Credit/Debit Card</div>
                                    <div className={`flex-1 p-3 border rounded-lg cursor-pointer text-center ${paymentMethod === 'upi' ? 'bg-primary-50 dark:bg-primary-600/20 border-primary-500' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'}`} onClick={() => setPaymentMethod('upi')}>UPI</div>
                                    <div className={`flex-1 p-3 border rounded-lg cursor-pointer text-center ${paymentMethod === 'netbanking' ? 'bg-primary-50 dark:bg-primary-600/20 border-primary-500' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'}`} onClick={() => setPaymentMethod('netbanking')}>Net Banking</div>
                                </div>

                                {paymentMethod === 'card' && (
                                     <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
                                         <div className="md:col-span-4">
                                             <FormInput label="Card Number" id="cardNumber" type="text" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleInputChange} error={errors.cardNumber} required autoComplete="cc-number" />
                                         </div>
                                          <div className="md:col-span-2">
                                             <FormInput label="Expiry Date" id="expiry" type="text" placeholder="MM / YY" value={formData.expiry} onChange={handleInputChange} error={errors.expiry} required autoComplete="cc-exp" />
                                          </div>
                                           <div className="md:col-span-2">
                                             <FormInput label="CVC" id="cvc" type="text" placeholder="123" value={formData.cvc} onChange={handleInputChange} error={errors.cvc} required autoComplete="cc-csc" />
                                          </div>
                                     </div>
                                )}
                                {paymentMethod === 'upi' && (
                                    <div className="pt-4">
                                        <FormInput label="UPI ID" id="upiId" type="text" placeholder="yourname@bank" value={upiId} onChange={(e) => setUpiId(e.target.value)} error={errors.upiId} required />
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">You will receive a payment request on your UPI app.</p>
                                    </div>
                                )}
                                {paymentMethod === 'netbanking' && (
                                    <div className="pt-4 text-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
                                        <p>You will be redirected to your bank's website to complete the payment.</p>
                                    </div>
                                )}
                             </div>
                        </div>
                    </div>
                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Order Summary</h2>
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700 mb-6 max-h-60 overflow-y-auto">
                            {items.map(item => (
                                <li key={item.project.id} className="py-3 flex justify-between items-center text-sm">
                                    <span className="text-gray-600 dark:text-gray-300 truncate pr-2">{item.project.title}</span>
                                    <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0">₹{item.project.price.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                              <div className="flex justify-between text-gray-600 dark:text-gray-300">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                              </div>
                               <div className="flex justify-between text-gray-600 dark:text-gray-300">
                                <span>GST (18%)</span>
                                <span>₹{gst.toFixed(2)}</span>
                              </div>
                               <div className="flex justify-between text-gray-900 dark:text-white font-bold text-xl border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                                <span>Total Payable</span>
                                <span>₹{total.toFixed(2)}</span>
                              </div>
                        </div>
                         <Button size="lg" className="w-full mt-6" type="submit" disabled={isProcessing}>
                            {isProcessing ? 'Processing Payment...' : `Pay ₹${total.toFixed(2)}`}
                        </Button>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-center">By placing your order, you agree to our Terms of Service.</p>
                    </div>
                </div>
            </form>
        </div>
    );
};
