import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const navigate = useNavigate();

    const categories = ["All", "Rings", "Necklaces", "Bracelets", "Earrings"];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/products");
                setProducts(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching products:", error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleBuyNow = (product) => {
        navigate('/orders', { state: { product } });
    };

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen bg-[#FAFBFB]">
            {/* Header Section */}
            <header className="pt-32 pb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-serif text-gold-950 mb-4 tracking-tight">Our Collection</h1>
                <p className="text-gray-500 font-sans text-sm tracking-[0.2em] uppercase">Handcrafted Elegance for Every Occasion</p>
                <div className="w-20 h-px bg-gold-400 mx-auto mt-8"></div>
            </header>

            {/* Filter Navigation */}
            <div className="max-w-7xl mx-auto px-4 mb-12">
                <div className="flex flex-wrap justify-center gap-8 border-b border-gray-100 pb-6">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`text-xs tracking-[0.2em] font-semibold transition-all duration-300 relative pb-2 overflow-hidden
                                ${selectedCategory === cat ? 'text-gold-600' : 'text-gray-400 hover:text-gray-800'}`}
                        >
                            {cat.toUpperCase()}
                            {selectedCategory === cat && (
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-600 animate-fade-in"></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <main className="max-w-7xl mx-auto px-4 pb-24">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredProducts.map(product => (
                            <div key={product._id || product.id} className="group cursor-pointer">
                                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5"></div>

                                    {/* Buy Now Button Overlay */}
                                    <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                        <button
                                            onClick={() => handleBuyNow(product)}
                                            className="w-full bg-white text-gold-950 py-3 text-[10px] items-center flex justify-center tracking-[0.2em] font-bold uppercase shadow-xl hover:bg-gold-950 hover:text-white transition-colors"
                                        >
                                            BUY NOW
                                        </button>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <p className="text-[10px] text-gold-600 tracking-[0.2em] uppercase mb-1 font-semibold">{product.category}</p>
                                    <h3 className="text-lg font-serif text-gray-900 mb-1 group-hover:text-gold-700 transition-colors">{product.name}</h3>
                                    <p className="text-gray-600 font-sans font-medium">${product.price.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {!loading && filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400 italic font-serif">Our vault is currently empty in this category.</p>
                    </div>
                )}
            </main>

            {/* Newsletter Section */}
            <section className="bg-gold-50 py-20 border-t border-gold-100">
                <div className="max-w-2xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-serif text-gold-950 mb-4">Join Our Inner Circle</h2>
                    <p className="text-gray-500 text-sm mb-8 tracking-wide">Be the first to know about new collections and exclusive events.</p>
                    <div className="flex gap-4">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="flex-1 bg-white border border-gold-200 px-6 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                        />
                        <button className="bg-gold-950 text-white px-8 py-3 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gold-800 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
