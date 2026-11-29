import { Home, Tag, KeyRound, Building, Compass } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const services = [
    {
        title: 'Buy Property',
        path: '/buy',
        icon: Home,
    },
    {
        title: 'Sell Property',
        path: '/admin/add-property',
        icon: Tag,
    },
    {
        title: 'Rent Property',
        path: '/rent',
        icon: KeyRound,
    },
    {
        title: 'Property Management',
        path: '/properties',
        icon: Building,
    },
    {
        title: 'Real Estate Consultation',
        path: '/contact',
        icon: Compass,
    },
];

const OurServices = () => {
    return(
        <section className="w-full bg-white py-16 sm:py-20">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="bg-[#F6F7F8] rounded-3xl border border-gray-200/70 px-6 py-10 sm:px-10 lg:px-12 shadow-xs">
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-10">

                        {/* Left Side: Heading & Subtitle */}
                        <div className="xl:max-w-xs shrink-0">
                            <div className="flex items-center gap-2.5 mb-2">
                                <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
                                <span className="text-sm font-semibold text-gray-800">
                                    Our Services
                                </span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
                                What We Offer
                            </h2>

                            <p className="mt-2.5 text-sm text-gray-500 leading-relaxed">
                                Complete real estate solutions under one roof.
                            </p>
                        </div>

                        {/* Right Side: Services Row with VErticle Dividers */}
                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
                            {services.map((service, idx) => {
                                const IconComponent = service.icon;
                                return(
                                    <Link
                                        key={idx}
                                        to={service.path}
                                        className="group flex flex-col items-center justify-center text-center px-4 py-6 lg:py-4 transition-all duration-200"
                                    >
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-900 group-hover:text-[#D6A64F] group-hover:scale-110 transition-all duration-200 mb-3">
                                            <IconComponent className="w-8 h-8 stroke-[1.8]" />
                                        </div>
                                        <span className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#D6A64F] transition-colors leading-snug">
                                            {service.title}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurServices;