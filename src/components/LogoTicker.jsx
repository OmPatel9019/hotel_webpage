import React from 'react';
import { Cloud, Database, Globe, Layers, Layout, Server, Shield, Smartphone } from 'lucide-react';

const logos = [
    { icon: Cloud, name: 'CloudSystems' },
    { icon: Database, name: 'DataFlow' },
    { icon: Globe, name: 'GlobalNet' },
    { icon: Layers, name: 'LayerTech' },
    { icon: Layout, name: 'UI Master' },
    { icon: Server, name: 'ServerPro' },
    { icon: Shield, name: 'SecureIt' },
    { icon: Smartphone, name: 'MobileApp' },
];

const LogoTicker = () => {
    return (
        <div className="w-full py-12 bg-gray-50 border-y border-gray-200 relative overflow-hidden flex whitespace-nowrap">
            {/* Container for the sliding content */}
            <div className="inline-flex animate-infinite-scroll items-center">
                {logos.map((logo, index) => (
                    <div key={index} className="flex items-center gap-2 mx-12 text-gray-500 hover:text-purple-600 transition-colors cursor-pointer group">
                        <logo.icon className="w-8 h-8 group-hover:text-secondary transition-colors" />
                        <span className="text-xl font-semibold tracking-wider">{logo.name}</span>
                    </div>
                ))}
            </div>

            {/* Duplicate set */}
            <div className="inline-flex animate-infinite-scroll items-center">
                {logos.map((logo, index) => (
                    <div key={`dup-${index}`} className="flex items-center gap-2 mx-12 text-gray-500 hover:text-purple-600 transition-colors cursor-pointer group">
                        <logo.icon className="w-8 h-8 group-hover:text-secondary transition-colors" />
                        <span className="text-xl font-semibold tracking-wider">{logo.name}</span>
                    </div>
                ))}
            </div>

            {/* Gradient masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
        </div>
    );
};

export default LogoTicker;
