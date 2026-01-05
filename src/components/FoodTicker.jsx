import React from 'react';

const foodItems = [
    { name: 'Butter Chicken', img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=300&q=80" },
    { name: 'Hyderabadi Biryani', img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: 'Paneer Tikka', img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=300&q=80" },
    { name: 'Masala Dosa', img: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: 'Garlic Naan', img: "https://media.istockphoto.com/id/1298748782/photo/traditional-indian-naan-flatbread.webp?a=1&b=1&s=612x612&w=0&k=20&c=ig9O8gdPTAdjE-0m4s--ZsiHiQskaBmU2nBBLO0dWRQ=" },
    { name: 'Samosa', img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=300&q=80" },
    { name: 'Chole Bhature', img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=300&q=80" },
    { name: 'Tandoori Chicken', img: "https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=300&q=80" },
    { name: 'Palak Paneer', img: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=300&q=80" },
    { name: 'Pani Puri', img: "https://media.istockphoto.com/id/1314329942/photo/goal-gappa-or-pani-puri.webp?a=1&b=1&s=612x612&w=0&k=20&c=gipl8gjcid4yNp9cIjVEvhyAFdlFyplwGXYgRv0jdoI=" },
];

const FoodTicker = () => {
    // Duplicate items to ensure we span the full screen width for seamless looping
    const displayItems = [...foodItems, ...foodItems, ...foodItems];

    return (
        <div className="w-full py-8 bg-amber-50 border-y border-amber-200 relative overflow-hidden flex whitespace-nowrap">
            {/* Container for the sliding content */}
            <div className="inline-flex animate-infinite-scroll items-center gap-12 pl-12">
                {displayItems.map((item, index) => (
                    <div key={`original-${index}`} className="flex flex-col items-center gap-3 cursor-pointer group">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-200 group-hover:border-orange-500 transition-colors shadow-md">
                            <img src={item.img} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <span className="text-sm font-semibold text-stone-600 tracking-wider group-hover:text-orange-600 transition-colors">{item.name}</span>
                    </div>
                ))}
            </div>

            {/* Duplicate set for loop */}
            <div className="inline-flex animate-infinite-scroll items-center gap-12 pl-12" aria-hidden="true">
                {displayItems.map((item, index) => (
                    <div key={`dup-${index}`} className="flex flex-col items-center gap-3 cursor-pointer group">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-200 group-hover:border-orange-500 transition-colors shadow-md">
                            <img src={item.img} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <span className="text-sm font-semibold text-stone-600 tracking-wider group-hover:text-orange-600 transition-colors">{item.name}</span>
                    </div>
                ))}
            </div>

            {/* Gradient masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-amber-50 to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-amber-50 to-transparent z-10"></div>
        </div>
    );
};

export default FoodTicker;
