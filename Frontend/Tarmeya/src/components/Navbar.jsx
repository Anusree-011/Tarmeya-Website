import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50">
            {/* Top Announcement Bar */}
            <div className="w-full bg-gold-950 text-gold-100 py-2 px-4 text-center text-xs tracking-[0.2em] font-medium border-b border-gold-900/30">
                <p>COMPLIMENTARY SHIPPING ON ALL ORDERS OVER $99</p>
            </div>

            {/* Main Navigation */}
            <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">

                        {/* Left: Search Icon (Placeholder for functionality) */}
                        <div className="flex-1 flex items-center">
                            <button className="icon-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            </button>
                        </div>

                        {/* Center: Brand Logo */}
                        <Link to="/" className="flex-shrink-0 flex items-center flex-col">
                            <h1 className="text-3xl font-serif tracking-widest text-gold-950 cursor-pointer">
                                TARMEYA
                            </h1>
                            <span className="text-[10px] tracking-[0.4em] text-gold-600 mt-1 uppercase font-semibold">Jewelry</span>
                        </Link>

                        {/* Right: User Actions */}
                        <div className="flex-1 flex items-center justify-end space-x-6">
                            <button className="hidden sm:inline-flex icon-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            </button>
                            <button className="icon-btn relative">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                                <span className="absolute top-1 right-1 bg-gold-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
                            </button>
                        </div>
                    </div>

                    {/* Desktop Menu Items */}
                    <div className="hidden sm:flex justify-center items-center space-x-12 pb-4 text-xs tracking-[0.2em] font-semibold text-gray-800">
                        <Link to="/" className="nav-link">HOME</Link>
                        <Link to="/products" className="nav-link">COLLECTIONS</Link>
                        <Link to="/orders" className="nav-link">ORDERS</Link>
                        <Link to="/add-product" className="nav-link text-gold-600">NEW PRODUCT</Link>

                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;