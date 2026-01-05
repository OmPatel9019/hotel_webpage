import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    { url: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=2070&auto=format&fit=crop", title: "Butter Chicken Masala" },
    { url: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=2070&auto=format&fit=crop", title: "Hyderabadi Biryani" },
    { url :"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D", title: "Masala Dosa"},
    { url:"https://media.istockphoto.com/id/1219174110/photo/malai-kofta-curry-in-black-bowl-at-dark-slate-background-malai-kofta-is-indian-cuisine-dish.webp?a=1&b=1&s=612x612&w=0&k=20&c=1b_rwv8br_ng6_ywzsstNebVUqfF2HyUMWhrH-A4kUs=",title: "Malai Kofta"}
];

const variants = {
    enter: {
        opacity: 0,
        scale: 1.05
    },
    center: {
        zIndex: 1,
        opacity: 1,
        scale: 1
    },
    exit: {
        zIndex: 0,
        opacity: 0
    }
};

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % slides.length);
        }, 50000);
        return () => clearInterval(timer);
    }, []);

    const handleNextImage = () => {
        setCurrentImage((prev) => (prev + 1) % slides.length);
    };

    return (
        <div id="home" className="min-h-screen pt-32 pb-20 w-full flex flex-col items-center justify-start gap-12 bg-gray-50">
            <div className="text-center px-4 max-w-4xl mx-auto z-10">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-600 font-serif">
                    SAVOR INDIA
                </h1>
                <p className="text-xl md:text-2xl text-stone-600 font-light tracking-wide">
                    Authentic flavors, unforgettable memories
                </p>
            </div>

            <div
                onClick={handleNextImage}
                className="relative w-full max-w-6xl mx-auto aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl cursor-pointer group border border-gray-200"
            >
                <AnimatePresence initial={false}>
                    <motion.div
                        key={currentImage}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            opacity: { duration: 0.8, ease: "easeInOut" },
                            scale: { duration: 0.8, ease: "easeInOut" }
                        }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 z-10" />
                        <img
                            src={slides[currentImage].url}
                            alt={slides[currentImage].title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-8 left-8 z-20">
                            <h3 className="text-3xl text-white font-serif font-bold drop-shadow-lg">{slides[currentImage].title}</h3>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Hint Arrow */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </div>
            </div>
        </div>
    );
};

export default Hero;
