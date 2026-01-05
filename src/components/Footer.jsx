import React from 'react';

const Footer = () => {
    return (
        <footer id="reservations" className="bg-stone-100 py-16 border-t border-stone-200 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">Visit Us</h2>
                            <p className="text-stone-600 max-w-sm">
                                123 Culinary Boulevard, Taste City<br />
                                <span className="block mt-2 font-semibold text-stone-700">Open Daily: 11:00 AM - 10:00 PM</span>
                            </p>
                        </div>

                        <div className="text-sm text-stone-500 space-y-2">
                            <a href="#" className="block hover:text-orange-600 transition-colors">Privacy Policy</a>
                            <p className="pt-4">&copy; 2024 SAVOR Restaurant. All rights reserved.</p>
                        </div>
                    </div>

                    <div className="glass-panel p-8 bg-white/70 shadow-lg border-stone-200">
                        <h3 className="text-xl font-bold text-stone-900 mb-6 ">Reservation form</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm text-stone-600 mb-1">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-white border border-stone-300 rounded-lg px-4 py-3 text-stone-900 focus:outline-none focus:border-orange-500 transition-colors placeholder-stone-400"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-stone-600 mb-1">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-white border border-stone-300 rounded-lg px-4 py-3 text-stone-900 focus:outline-none focus:border-orange-500 transition-colors placeholder-stone-400"
                                    placeholder="name@example.com"
                                />
                            </div>
                            <button className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] shadow-md">
                                <span>Submit</span>
                                
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
