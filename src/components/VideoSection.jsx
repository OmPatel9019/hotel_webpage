import React from 'react';

const VideoSection = () => {
    return (
        <section className="py-20 bg-stone-50 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-stone-900 mb-4 font-serif">A Glimpse Into Our Kitchen</h2>
                    <p className="text-stone-600">Witness the passion and precision behind every plate</p>
                </div>

                <div className="glass-panel p-4 relative aspect-video w-full overflow-hidden rounded-2xl group border border-stone-200 shadow-xl bg-white">
                    {/* Placeholder for Video or actual iframe */}
                    <iframe
                        className="w-full h-full rounded-xl"
                        src="https://www.youtube.com/embed/a8EmEWg9ars"
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>

                    {/* Overlay if not autoplaying (Optional visual flair) */}
                    <div className="absolute inset-0 pointer-events-none group-hover:bg-transparent transition-colors duration-300"></div>
                </div>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[100px] pointer-events-none rounded-full"></div>
        </section>
    );
};

export default VideoSection;
