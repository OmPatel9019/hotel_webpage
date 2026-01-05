import React from 'react';

const AboutUs = () => {
    return (
        <section id="our-story" className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                     {/* Image Section - Simplified  */}
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW5kaWFuJTIwcmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D"
                            alt="Chef plating dish"
                            className="w-full h-auto rounded-xl shadow-lg"
                        />
                    </div>

                    {/* Content Section - Simplified */}
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold text-stone-900 font-serif">Culinary Mastery</h2>
                        <div className="space-y-4 text-stone-600 leading-relaxed text-lg">
                            <p>
                                At SAVOR, every meal is an opportunity to create a memory. Our ingredients are locally sourced from organic farms, ensuring the freshest flavors in every bite.
                            </p>
                            <p>
                                Founded in 2024, our kitchen is led by award-winning Executive Chefs who blend traditional techniques with modern innovation. We promise an unforgettable dining experience.
                            </p>

                            <div className="flex gap-8 pt-6">
                                <div>
                                    <h3 className="text-3xl font-bold text-orange-600">15+</h3>
                                    <p className="text-stone-500 font-medium">Years Experience</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-orange-600">4.9</h3>
                                    <p className="text-stone-500 font-medium">Star Rating</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
