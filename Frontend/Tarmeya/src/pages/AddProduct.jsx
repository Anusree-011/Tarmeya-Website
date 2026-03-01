import axios from 'axios';
import React, { useState } from 'react';

const AddProduct = () => {
    const [productData, setProductData] = useState({
        name: '',
        category: 'Rings',
        price: '',
        description: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const categories = ["Rings", "Necklaces", "Bracelets", "Earrings"];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProductData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUploading(true);

        const formData = new FormData();
        formData.append('name', productData.name);
        formData.append('category', productData.category);
        formData.append('price', productData.price);
        formData.append('description', productData.description);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const response = await axios.post("http://localhost:5000/api/products", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (response.status === 201) {
                setIsSuccess(true);
                // Reset form
                setProductData({
                    name: '',
                    category: 'Rings',
                    price: '',
                    description: ''
                });
                setImageFile(null);
                setImagePreview(null);

                setTimeout(() => setIsSuccess(false), 3000);
            }
        } catch (error) {
            console.error("Error adding product:", error);
            alert("Product addition failed: " + (error.response?.data?.message || error.message));
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAFBFB]">
            <main className="max-w-3xl mx-auto px-4 pt-32 pb-24">
                <header className="text-center mb-16">
                    <h1 className="text-4xl font-serif text-gold-950 mb-4 tracking-tight">Expand Collection</h1>
                    <p className="text-gray-500 font-sans text-sm tracking-[0.2em] uppercase">Add a New Masterpiece</p>
                    <div className="w-20 h-px bg-gold-400 mx-auto mt-8"></div>
                </header>

                <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100 rounded-sm relative">
                    {isSuccess && (
                        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-fade-in rounded-sm">
                            <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b87a10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            </div>
                            <h3 className="text-2xl font-serif text-gold-950">Product Added</h3>
                            <p className="text-gray-500 text-sm mt-2">The collection has been updated successfully.</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-bold mb-3">Product Name</label>
                                <input
                                    required
                                    name="name"
                                    value={productData.name}
                                    onChange={handleInputChange}
                                    placeholder="e.g. Royal Emerald Pendant"
                                    className="w-full bg-gray-50 border border-gray-100 px-5 py-4 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-all placeholder:text-gray-300"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-bold mb-3">Category</label>
                                    <select
                                        name="category"
                                        value={productData.category}
                                        onChange={handleInputChange}
                                        className="w-full bg-gray-50 border border-gray-100 px-5 py-4 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-all appearance-none cursor-pointer"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-bold mb-3">Price ($)</label>
                                    <input
                                        required
                                        name="price"
                                        type="number"
                                        value={productData.price}
                                        onChange={handleInputChange}
                                        placeholder="0.00"
                                        className="w-full bg-gray-50 border border-gray-100 px-5 py-4 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-all placeholder:text-gray-300"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-bold mb-3">Product Image</label>
                                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-sm p-8 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative">
                                    <input
                                        required={!imagePreview}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />

                                    {imagePreview ? (
                                        <div className="relative w-full aspect-video">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="w-full h-full object-contain rounded-sm"
                                            />
                                            <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                                <p className="text-white text-xs font-bold tracking-widest uppercase bg-gold-950/80 px-4 py-2">Change Image</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <svg className="mx-auto h-12 w-12 text-gray-300" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <p className="mt-2 text-sm text-gray-500 font-medium">Click or drag a masterpiece image here</p>
                                            <p className="mt-1 text-xs text-gray-400 tracking-wider">PNG, JPG, WEBP up to 5MB</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-bold mb-3">Description</label>
                                <textarea
                                    required
                                    name="description"
                                    value={productData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    placeholder="Describe the craftsmanship and materials..."
                                    className="w-full bg-gray-50 border border-gray-100 px-5 py-4 text-sm text-gray-900 focus:outline-none focus:border-gold-400 transition-all placeholder:text-gray-300 resize-none"
                                ></textarea>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isUploading}
                            className={`w-full bg-gold-950 text-white py-5 text-xs tracking-[0.3em] font-bold uppercase hover:bg-gold-800 transition-all duration-500 shadow-xl shadow-gold-950/10 active:scale-[0.99] ${isUploading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isUploading ? 'Uploading Masterpiece...' : 'Publish Product'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default AddProduct;
