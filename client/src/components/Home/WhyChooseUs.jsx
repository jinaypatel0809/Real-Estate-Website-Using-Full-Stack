import React from "react";
import { ShieldCheck, Gem, Headphones, Zap, Subtitles } from "lucide-react";

const features = [
    {
        icon: ShieldCheck,
        title: 'Trusted Properties',
        Subtitle: '100% Verified Listings',
    },
    {
        icon: Gem,
        title: 'Expert Agents',
        Subtitle: 'Professional Support',
    },
    {
        icon: Headphones,
        title: '24/7 Support',
        Subtitle: 'Always Here for You',
    },
    {
        icon: Zap,
        title: 'Best Deals',
        Subtitle: 'Great Prices',
    },
];

const WhyChooseUs = () => {
    return(
        <section className="w-full bg-white py-16 sm:py-20">
            {/* Full Width Container matching previous sections */}
            <div className="w-full px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
                        <span className="text-sm font-semibold text-gray-800">
                            Why Choose Us
                        </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
                        Your Trusted Real Estate Partner
                    </h2>
                </div>

                {/* 4-Column Features Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((item, idx) => {
                        const IconComponent = item.icon;
                        return(
                            <div 
                                key={idx}
                                className="group bg-[#F8F9FA] hover:bg-white rounded-2xl border border-gray-200/80 hover:border-[#D6A64F] p-8 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(214,166,79,0.12)] transition-all duration-300"
                            >
                                {/* Gold/Dark Icon Container */}
                                <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#D6A64F]/15 border border-gray-100 flex items-center justify-center text-[#D6A64F] shadow-xs mb-5 transition-colors">
                                    <IconComponent className="w-7 h-7 stroke-[2]" />
                                </div>

                                {/* Title */}
                                <h3 className="text-base font-bold text-gray-950 tracking-tight mb-1">
                                    {item.title}
                                </h3>

                                {/* Subtitle */}
                                <p className="text-xs sm:text-sm font-medium text-gray-500">
                                    {item.Subtitle}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;