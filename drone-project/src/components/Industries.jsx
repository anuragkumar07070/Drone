import React, { useState } from "react";
import {
    Factory,
    Zap,
    Shield,
    Trees,
    Landmark,
    Train,
    Building2,
    Mountain,
    Wheat,
    Home,
    Siren,
    ArrowRight,
    Sparkles,
    HardHat
} from "lucide-react";

const Industries = () => {
    const [selectedIndustry, setSelectedIndustry] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    console.log(selectedIndustry);

    const industries = [
        {
            icon: <Zap size={40} strokeWidth={1.5} />,
            title: "Energy & Utilities",
            desc: "Advanced drone solutions for power grid inspection, solar farm monitoring, and renewable energy asset management with thermal imaging.",
            image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
            color: "from-yellow-500 to-orange-500",
            stats: "500+ Inspections"
        },
        {
            icon: <Factory size={40} strokeWidth={1.5} />,
            title: "Oil & Gas",
            desc: "Comprehensive pipeline inspection, refinery monitoring, and offshore platform surveillance with advanced UAV technology.",
            image: "https://i.pinimg.com/1200x/10/c0/1a/10c01a5bda927cb1681ee482ad832334.jpg",
            color: "from-gray-600 to-gray-800",
            stats: "1000+ KM Pipelines"
        },
        {
            icon: <Shield size={40} strokeWidth={1.5} />,
            title: "Defense",
            desc: "Military-grade surveillance, reconnaissance operations, and strategic monitoring with cutting-edge drone technology for national security.",
            image: "https://i.pinimg.com/736x/fe/59/b4/fe59b4c4ec3466ef8890a65f94bf2b49.jpg",
            color: "from-slate-700 to-gray-900",
            stats: "Classified Operations"
        },
        {
            icon: <Trees size={40} strokeWidth={1.5} />,
            title: "Forestry & Conservation",
            desc: "Wildlife conservation, deforestation tracking, forest health monitoring, and ecosystem analysis with sustainable aerial solutions.",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
            color: "from-green-600 to-teal-600",
            stats: "100+ Ecosystems"
        },
        {
            icon: <Landmark size={40} strokeWidth={1.5} />,
            title: "Government & Public Agencies",
            desc: "Urban planning, infrastructure inspection, environmental monitoring, and smart city solutions for efficient governance.",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
            color: "from-slate-600 to-blue-700",
            stats: "50+ Agencies"
        },
        {
            icon: <Train size={40} strokeWidth={1.5} />,
            title: "Infrastructure & Transportation",
            desc: "Railway track inspection, highway monitoring, bridge assessment, and traffic analysis with comprehensive aerial intelligence.",
            image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
            color: "from-blue-500 to-indigo-600",
            stats: "2000+ KM Tracks"
        },
        {
            icon: <HardHat size={40} strokeWidth={1.5} />,
            title: "Construction & Engineering",
            desc: "Real-time site surveying, progress tracking, safety compliance monitoring with accurate 3D models and volumetric measurements.",
            image: "https://images.unsplash.com/photo-1609867271967-a82f85c48531?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            color: "from-orange-500 to-red-500",
            stats: "300+ Projects"
        },
        {
            icon: <Mountain size={40} strokeWidth={1.5} />,
            title: "Mining & Aggregates",
            desc: "Accurate stockpile measurement, quarry mapping, safety inspections, and volumetric analysis with LiDAR-equipped drones.",
            image: "https://i.pinimg.com/736x/aa/56/a1/aa56a1b96f4d7222c6d7a02f596e36fd.jpg",
            color: "from-amber-600 to-yellow-700",
            stats: "50+ Mining Sites"
        },
        {
            icon: <Wheat size={40} strokeWidth={1.5} />,
            title: "Precision Agriculture",
            desc: "Multispectral crop health analysis, irrigation management, yield prediction, and precision farming solutions for optimized harvest.",
            image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
            color: "from-green-500 to-emerald-600",
            stats: "10,000+ Acres"
        },
        {
            icon: <Home size={40} strokeWidth={1.5} />,
            title: "Property Development & Maintenance",
            desc: "Stunning aerial photography for marketing, comprehensive roof inspections, property surveys, and development documentation.",
            image: "https://i.pinimg.com/736x/ea/2b/0a/ea2b0acc410f97762c70bc6924cda91d.jpg",
            color: "from-purple-500 to-pink-500",
            stats: "800+ Properties"
        },
        {
            icon: <Siren size={40} strokeWidth={1.5} />,
            title: "Public Safety",
            desc: "Rapid emergency response, search and rescue operations, disaster assessment with thermal cameras and real-time streaming.",
            image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80",
            color: "from-red-500 to-rose-600",
            stats: "100+ Missions"
        }
    ];

    return (
        <section
            id="industries"
            className="relative w-full h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-20 overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-20 w-96 h-96 bg-[#FFB600] rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-8 h-full flex flex-col">

                {/* Header */}
                <div className="text-center mb-6">

                    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
                        Industries We <span className="text-[#FFB600]">Serve</span>
                    </h2>
                    <p className="text-gray-400 text-base">
                        Click on any industry to explore our specialized solutions
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6 flex-1 overflow-hidden">

                    {/* Left Side - Industry List */}
                    <div className="relative overflow-hidden rounded-2xl p-4 transition-all duration-700 bg-transparent">
                        <div
                            className="relative overflow-y-auto pr-2 space-y-2 scrollbar-thin scrollbar-thumb-[#FFB600]/50 scrollbar-track-gray-800/50 rounded-lg h-full scroll-smooth pb-20"
                            style={{ overflowAnchor: 'none' }}
                        >
                            {industries.map((industry, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedIndustry(index)}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className={`group cursor-pointer p-4 rounded-xl border-2 transition-all duration-500 relative ${selectedIndustry?.title === industry.title
                                            ? 'border-[#FFB600] bg-gradient-to-r from-gray-700 to-gray-900 shadow-xl shadow-[#FFB600]/30'
                                            : 'border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600]/50 hover:bg-gray-800/60 backdrop-blur-sm'
                                        }`}
                                >
                                    {/* Hover Glow Effect */}
                                    <div className={`absolute inset-0 bg-gradient-to-r ${industry.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                                    <div className="flex items-center gap-3 relative z-10">
                                        <div className={`flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-500 ${selectedIndustry?.title === industry.title
                                                ? 'bg-white/30 text-white scale-110 rotate-6'
                                                : 'bg-gray-800/80 text-[#FFB600] group-hover:scale-110 group-hover:rotate-6'
                                            }`}>
                                            {industry.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={`text-lg font-bold transition-colors mb-1 ${selectedIndustry?.title === industry.title
                                                    ? 'text-white'
                                                    : 'text-gray-300 group-hover:text-white'
                                                }`}>
                                                {industry.title}
                                            </h3>
                                            <p className={`text-xs font-medium transition-all duration-300 ${selectedIndustry?.title === industry.title
                                                    ? 'text-white/90'
                                                    : 'text-gray-500 group-hover:text-[#FFB600]'
                                                }`}>
                                                {industry.stats}
                                            </p>
                                        </div>
                                        <div className={`transform transition-all duration-300 ${selectedIndustry?.title === industry.title ? 'rotate-90 scale-125' : 'group-hover:translate-x-1'
                                            }`}>
                                            <ArrowRight
                                                size={20}
                                                className={`${selectedIndustry?.title === industry.title
                                                        ? 'text-white'
                                                        : 'text-gray-600 group-hover:text-[#FFB600]'
                                                    }`}
                                            />
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    {(selectedIndustry?.title === industry.title || hoveredIndex === index) && (
                                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFB600] to-transparent animate-pulse"></div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Selected Industry Details */}
                    <div className="flex items-center justify-center">
                        {selectedIndustry !== null && (
                            <div className="relative w-full h-full flex flex-col">
                                {/* Image Container with Parallax Effect */}
                                <div className="relative min-h-[280px] max-h-[320px] h-[40%] rounded-2xl overflow-hidden mb-4 group shadow-2xl">
                                    <img
                                        src={industries[selectedIndustry].image}
                                        alt={industries[selectedIndustry].title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />


                                    {/* Floating Stats Badge */}
                                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-xl px-4 py-2 rounded-lg border border-white/20 shadow-xl">
                                        <p className="text-white font-bold text-sm">{industries[selectedIndustry].stats}</p>
                                    </div>

                                    {/* Floating Icon */}
                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xl p-3 rounded-xl border border-white/30 shadow-xl group-hover:scale-110 transition-transform">
                                        <div className="text-white">
                                            {industries[selectedIndustry].icon}
                                        </div>
                                    </div>

                                    {/* Bottom Gradient Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent"></div>
                                </div>

                                {/* Content Card */}
                                <div className="flex-1 bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl p-6 rounded-2xl border border-gray-700/50 shadow-2xl relative overflow-hidden">
                                    {/* Animated Corner Accents */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFB600]/20 to-transparent blur-2xl"></div>
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/20 to-transparent blur-2xl"></div>

                                    <div className="relative z-10">
                                        {/* Title with Gradient */}
                                        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                            {industries[selectedIndustry].title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-300 text-base leading-relaxed mb-6">
                                            {industries[selectedIndustry].desc}
                                        </p>

                                        {/* CTA Button */}
                                        <button className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-xl hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300">
                                            <span>Learn More</span>
                                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Industries;