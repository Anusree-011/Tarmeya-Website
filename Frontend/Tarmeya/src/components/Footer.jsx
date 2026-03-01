import React from "react";
import { Link } from "react-router-dom";
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 text-gold-950 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-8">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex flex-col">
                            <h2 className="text-3xl font-serif tracking-[0.2em] text-gold-950">
                                TARMEYA
                            </h2>
                            <span className="text-[10px] tracking-[0.4em] text-gold-600 mt-1 uppercase font-semibold">Jewelry</span>
                        </div>

                        <p className="text-gray-500 font-sans text-sm leading-relaxed max-w-xs">
                            Crafting timeless elegance and exquisite jewelry for your most cherished moments. Experience the art of luxury.
                        </p>

                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                                <a key={index} href="#" className="w-10 h-10 rounded-full border border-gold-100 flex items-center justify-center text-gold-900 hover:bg-gold-950 hover:text-white transition-all duration-300">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-gold-600">
                            Collections
                        </h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li><Link to="/products" className="hover:text-gold-700 transition">Rings</Link></li>
                            <li><Link to="/products" className="hover:text-gold-700 transition">Necklaces</Link></li>
                            <li><Link to="/products" className="hover:text-gold-700 transition">Bracelets</Link></li>
                            <li><Link to="/products" className="hover:text-gold-700 transition">Earrings</Link></li>
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h4 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-gold-600">
                            Services
                        </h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li><Link to="/orders" className="hover:text-gold-700 transition">Track Order</Link></li>
                            <li className="hover:text-gold-700 transition cursor-pointer">Shipping & Returns</li>
                            <li className="hover:text-gold-700 transition cursor-pointer">Size Guide</li>
                            <li className="hover:text-gold-700 transition cursor-pointer">Jewelry Care</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                            Contact Us
                        </h4>

                        <div className="space-y-4 text-gray-500 text-sm font-medium">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-gold-600 mt-1" />
                                <span>123 Luxury Lane, Gold District<br />New York, NY 10001</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-gold-600" />
                                <span>+1 (212) 555-0198</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-gold-600" />
                                <span>concierge@tarmeya.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-[10px] tracking-widest font-bold uppercase">
                    <p>© {new Date().getFullYear()} TARMEYA JEWELRY. ALL RIGHTS RESERVED.</p>

                    <div className="flex gap-8">
                        <span className="hover:text-gold-700 transition cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-gold-700 transition cursor-pointer">Terms of Service</span>
                        <span className="hover:text-gold-700 transition cursor-pointer">Cookie Settings</span>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
