import axios from 'axios';
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const Order = () => {
    const location = useLocation();
    const selectedProduct = location.state?.product;

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        paymentMethod: 'card'
    });

    const [isOrdered, setIsOrdered] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedProduct) {
            alert("Please select a product first.");
            return;
        }

        try {
            // Include totalAmount which is required by the backend
            const orderPayload = {
                ...formData,
                totalAmount: selectedProduct.price
            };

            const response = await axios.post("http://localhost:5000/api/orders", orderPayload);

            if (response.status === 201) {
                setIsOrdered(true);
                console.log("Order successful:", response.data);
            }
        }
        catch (error) {
            console.error("Checkout error:", error);
            alert("Checkout failed: " + (error.response?.data?.message || error.message));
        }
    };

    if (isOrdered) {
        return (
            <div className="min-h-screen bg-[#FAFBFB]">
                <div className="pt-40 px-4 text-center max-w-2xl mx-auto">
                    <div className="w-20 h-20 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-fade-in">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#b87a10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <h1 className="text-4xl font-serif text-gold-950 mb-4">Order Placed Successfully</h1>
                    <p className="text-gray-500 mb-8">Thank you for choosing Tarmeya. Your exquisite piece is being prepared for shipment.</p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="bg-gold-950 text-white px-10 py-4 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gold-800 transition-colors"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAFBFB]">
            <main className="relative z-0 max-w-7xl mx-auto px-4 pt-32 pb-24">
                <header className="text-center mb-16">
                    <h1 className="text-4xl font-serif text-gold-950 mb-4 tracking-tight">Checkout</h1>
                    <p className="text-gray-500 font-sans text-sm tracking-[0.2em] uppercase">Complete Your Acquisition</p>
                    <div className="w-20 h-px bg-gold-400 mx-auto mt-8"></div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Billing Form */}
                    <div className="bg-white p-8 shadow-sm border border-gray-100 rounded-sm relative z-10">
                        <h2 className="text-xl font-serif text-gold-950 mb-8 pb-4 border-b border-gray-50">Delivery Information</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="firstName" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">First Name</label>
                                    <input
                                        required
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">Last Name</label>
                                    <input
                                        required
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer" >Email Address</label>
                                <input
                                    required
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    type="email"
                                    className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">Phone Number</label>
                                <input
                                    required
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    type="tel"
                                    className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                />
                            </div>

                            <div>
                                <label htmlFor="address" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">Shipping Address</label>
                                <textarea
                                    required
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    rows="3"
                                    className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors italic"
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="city" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">City</label>
                                    <input
                                        required
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="zipCode" className="block text-[10px] tracking-[0.1em] text-gray-400 uppercase font-semibold mb-2 cursor-pointer">Zip Code</label>
                                    <input
                                        required
                                        id="zipCode"
                                        name="zipCode"
                                        value={formData.zipCode}
                                        onChange={handleInputChange}
                                        type="text"
                                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-colors"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-gold-950 text-white py-4 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gold-800 transition-all duration-300 shadow-lg shadow-gold-950/20 active:scale-[0.98]">
                                Place Secure Order
                            </button>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:sticky lg:top-32 h-fit relative z-10">
                        <div className="bg-gold-950 text-gold-50 p-8 rounded-sm">
                            <h2 className="text-xl font-serif mb-8 pb-4 border-b border-gold-900">Your Selection</h2>

                            {selectedProduct ? (
                                <>
                                    <div className="space-y-6 mb-8">
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 bg-white/10 rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-sm font-medium tracking-wide">{selectedProduct.name}</h3>
                                                <p className="text-[10px] text-gold-400 uppercase tracking-widest mt-1">{selectedProduct.category}</p>
                                            </div>
                                            <p className="text-sm font-medium">${selectedProduct.price.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 text-sm border-t border-gold-900 pt-6">
                                        <div className="flex justify-between text-gold-300">
                                            <span>Subtotal</span>
                                            <span>${selectedProduct.price.toLocaleString()}.00</span>
                                        </div>
                                        <div className="flex justify-between text-gold-300">
                                            <span>Shipping</span>
                                            <span className="text-green-400 uppercase text-[10px] tracking-widest font-bold">Complimentary</span>
                                        </div>
                                        <div className="flex justify-between text-xl font-serif pt-4 border-t border-gold-900 mt-4">
                                            <span>Total</span>
                                            <span className="text-gold-100">${selectedProduct.price.toLocaleString()}.00</span>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-10 border-2 border-dashed border-gold-900 rounded-sm">
                                    <p className="text-gold-400 italic text-sm">No item selected</p>
                                    <button
                                        onClick={() => window.location.href = '/products'}
                                        className="mt-4 text-[10px] tracking-widest uppercase text-gold-200 hover:text-white underline"
                                    >
                                        Browse Collection
                                    </button>
                                </div>
                            )}

                            <div className="mt-8 flex items-center justify-center gap-3 text-gold-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                <span className="text-[10px] tracking-[0.2em] uppercase font-bold">Secure Encrypted Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Order;