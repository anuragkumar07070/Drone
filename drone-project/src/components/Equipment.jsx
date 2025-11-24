import React, { useState } from "react";
import {
    Drone,
    Zap,
    Camera,
    Radar,
    Radio,
    Battery,
    Gauge,
    Wind,
    Maximize2,
    ChevronRight,
    Star,
    CheckCircle2,
    ArrowRight,
    X,
    Package,
    Sparkles,
    Wifi,
    Thermometer,
    Map,
    Clock
} from "lucide-react";

const Equipment = () => {
    const [selectedDrone, setSelectedDrone] = useState(null);
    const [hoveredDrone, setHoveredDrone] = useState(null);

    const drones = [
        {
            name: "DJI Neo 2",
            tagline: "Ultra-Portable Powerhouse",
            image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
            price: "$199",
            specs: {
                weight: "135g",
                flightTime: "18 min",
                maxSpeed: "16 m/s",
                camera: "4K/30fps"
            },
            features: [
                "Palm Takeoff & Landing",
                "AI Subject Tracking",
                "Voice Control",
                "4K Stabilized Video",
                "QuickShots Modes",
                "Lightweight Design"
            ],
            description: "The most compact and affordable DJI drone perfect for beginners and content creators on the go."
        },
        {
            name: "DJI Mini 5 Pro",
            tagline: "Professional Quality, Mini Size",
            image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80",
            price: "$759",
            specs: {
                weight: "249g",
                flightTime: "34 min",
                maxSpeed: "16 m/s",
                camera: "4K/60fps HDR"
            },
            features: [
                "Under 250g (No Registration)",
                "Omnidirectional Obstacle Sensing",
                "ActiveTrack 5.0",
                "10-bit D-Log M Color",
                "True Vertical Shooting",
                "Enhanced Night Mode"
            ],
            description: "Flagship mini drone with professional features, perfect for travelers and aerial photographers."
        },
        {
            name: "DJI Zenmuse L2",
            tagline: "Integrated LiDAR Solution",
            image: "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=800&q=80",
            price: "$8,999",
            specs: {
                weight: "1.2kg",
                pointRate: "240,000 pts/s",
                accuracy: "±5cm",
                camera: "RGB 20MP"
            },
            features: [
                "High-Precision LiDAR",
                "Point Cloud Generation",
                "RGB Integration",
                "DJI Terra Compatibility",
                "Real-time 3D Modeling",
                "Multi-Return Technology"
            ],
            description: "Professional LiDAR payload for accurate surveying, mapping, and 3D reconstruction."
        },
        {
            name: "DJI Matrice 400 RTK",
            tagline: "Next-Gen Flagship Platform",
            image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=800&q=80",
            price: "$14,999",
            specs: {
                weight: "6.47kg",
                flightTime: "55 min",
                maxPayload: "2.7kg",
                operatingTemp: "-20°C to 50°C"
            },
            features: [
                "IP55 Weather Resistance",
                "Redundant Systems",
                "6-Directional Sensing",
                "FPV Camera + Main Camera",
                "RTK Positioning",
                "Hot-Swappable Batteries"
            ],
            description: "Industrial-grade platform for demanding missions with unmatched reliability and versatility."
        },

        {
            name: "DJI Mavic 3 Enterprise",
            tagline: "Enterprise Ready",
            image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80",
            price: "$5,499",
            specs: {
                weight: "915g",
                flightTime: "45 min",
                maxSpeed: "21 m/s",
                camera: "20MP Wide + 12MP Tele"
            },
            features: [
                "Mechanical Shutter",
                "RTK Module",
                "56x Hybrid Zoom",
                "Thermal Camera Option",
                "Mapping & Inspection Tools",
                "AES-256 Encryption"
            ],
            description: "Professional-grade solution for public safety, inspection, and surveying applications."
        },

        {
            name: "DJI Inspire 3",
            tagline: "Hollywood in the Sky",
            image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
            price: "$16,499",
            specs: {
                weight: "4kg",
                flightTime: "28 min",
                maxSpeed: "94 km/h",
                camera: "X9-8K Air"
            },
            features: [
                "8K ProRes RAW",
                "Full-Frame Sensor",
                "360° Rotating Gimbal",
                "Dual-Operator Control",
                "Centimeter-Level RTK",
                "Repeatable Routes"
            ],
            description: "Cinema-grade aerial platform for professional filmmaking and high-end productions."
        }
    ];

    return (
        <section
            id="equipment"
            className="relative w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-20 w-96 h-96 bg-[#FFB600] rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-8">

                {/* Header */}
                <div className="text-center mb-12">

                    <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
                        Our <span className="text-[#FFB600]">Equipment</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
                        State-of-the-art DJI drones and equipment for every mission, from consumer content creation to enterprise operations
                    </p>
                </div>

                {/* Drones Layout */}
                <div className="flex gap-6">

                    {/* Main Grid/Expanded Area */}
                    <div className={`transition-all duration-500 ${selectedDrone ? 'w-2/3' : 'w-full'}`}>
                        <div className={`grid ${selectedDrone ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                            {drones.map((drone, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedDrone(selectedDrone?.name === drone.name ? null : drone)}
                                    onMouseEnter={() => !selectedDrone && setHoveredDrone(index)}
                                    onMouseLeave={() => setHoveredDrone(null)}
                                    className={`group cursor-pointer rounded-2xl border-2 transition-all duration-500 relative overflow-hidden ${selectedDrone?.name === drone.name
                                            ? 'col-span-1 row-span-1 border-[#FFB600] bg-gradient-to-br from-gray-800/90 to-gray-900/90 shadow-2xl shadow-[#FFB600]/30'
                                            : selectedDrone
                                                ? 'hidden'
                                                : 'border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600]/50 hover:bg-gray-800/60 hover:scale-102'
                                        }`}
                                >
                                    {/* Regular Card View */}
                                    {!selectedDrone && (
                                        <>
                                            {/* Image */}
                                            <div className="relative h-48 overflow-hidden rounded-t-xl">
                                                <img
                                                    src={drone.image}
                                                    alt={drone.name}
                                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                                />
                                            </div>

                                            {/* Content */}
                                            <div className="p-6">
                                                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-[#FFB600] transition-colors">
                                                    {drone.name}
                                                </h3>
                                                <p className="text-sm text-gray-400 mb-4">{drone.tagline}</p>

                                                {/* Quick Specs */}
                                                <div className="grid grid-cols-2 gap-2 mb-4">
                                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                                        <Battery size={14} className="text-[#FFB600]" />
                                                        <span>{drone.specs.flightTime}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                                        <Gauge size={14} className="text-[#FFB600]" />
                                                        <span>{drone.specs.weight}</span>
                                                    </div>
                                                </div>

                                                {/* Price */}
                                                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                                                    <span className="text-2xl font-bold text-[#FFB600]">{drone.price}</span>
                                                    <ChevronRight size={20} className="text-gray-600 group-hover:text-[#FFB600] group-hover:translate-x-1 transition-all" />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Expanded Card View */}
                                    {selectedDrone?.name === drone.name && (
                                        <div className="relative z-10 h-screen overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-[#FFB600]/50 scrollbar-track-gray-800/50">
                                            {/* Header */}
                                            <div className="flex items-center justify-between mb-6 sticky top-0 bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-xl p-4 rounded-xl -mx-4 z-10">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FFB600] to-[#FFA500] flex items-center justify-center shadow-lg">
                                                        <Drone size={32} className="text-white" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-3xl font-bold text-[#FFB600] mb-1">{drone.name}</h3>
                                                        <p className="text-gray-400 text-sm">{drone.tagline}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedDrone(null);
                                                    }}
                                                    className="p-3 rounded-xl border-2 border-gray-600 text-gray-400 hover:border-[#FFB600] hover:text-[#FFB600] hover:bg-[#FFB600]/5 transition-all duration-300"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            {/* Scrollable Content */}
                                            <div className="space-y-6">
                                                {/* Image */}
                                                <div className="relative h-64 rounded-xl overflow-hidden">
                                                    <img
                                                        src={drone.image}
                                                        alt={drone.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>

                                                {/* Description */}
                                                <p className="text-gray-300 text-base leading-relaxed">
                                                    {drone.description}
                                                </p>

                                                {/* Specifications */}
                                                <div>
                                                    <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                                        <Gauge size={18} className="text-[#FFB600]" />
                                                        Technical Specifications
                                                    </h4>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {Object.entries(drone.specs).map(([key, value], idx) => (
                                                            <div key={idx} className="p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                                                                <div className="text-xs text-gray-500 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                                                                <div className="text-sm font-bold text-white">{value}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Features */}
                                                <div>
                                                    <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                                        <Star size={18} className="text-[#FFB600]" />
                                                        Key Features
                                                    </h4>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {drone.features.map((feature, idx) => (
                                                            <div key={idx} className="flex items-center gap-2 p-2 bg-gray-900/50 rounded-lg">
                                                                <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                                                <span className="text-sm text-gray-300">{feature}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Price & CTA */}
                                                <div className="sticky bottom-0 bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-xl -mx-4 p-4 rounded-xl">
                                                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#FFB600]/10 to-[#FFA500]/10 rounded-xl border border-[#FFB600]/30">
                                                        <div>
                                                            <div className="text-sm text-gray-400 mb-1">Starting at</div>
                                                            <div className="text-3xl font-bold text-[#FFB600]">{drone.price}</div>
                                                        </div>
                                                        <div className="flex gap-3">
                                                            <button className="px-6 py-3 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black rounded-xl font-bold hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300">
                                                                Get Quote
                                                            </button>
                                                            <button className="px-6 py-3 border-2 border-gray-600 text-gray-300 rounded-xl font-bold hover:border-[#FFB600] hover:text-[#FFB600] transition-all duration-300">
                                                                Specs Sheet
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}


                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Sidebar - List of Other Drones */}
                    {selectedDrone && (
                        <div className="w-1/3 flex flex-col gap-3 transition-all duration-500 max-h-[800px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#FFB600]/50 scrollbar-track-gray-800/50">
                            {drones
                                .filter(d => d.name !== selectedDrone.name)
                                .map((drone, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedDrone(drone)}
                                        className="group cursor-pointer rounded-xl border-2 border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600]/50 hover:bg-gray-800/60 transition-all duration-300 overflow-hidden"
                                    >
                                        <div className="flex gap-3 p-3">
                                            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                                <img
                                                    src={drone.image}
                                                    alt={drone.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors truncate mb-1">
                                                    {drone.name}
                                                </h4>
                                                <p className="text-xs text-gray-500 mb-2">{drone.tagline}</p>
                                                <div className="text-sm font-bold text-[#FFB600]">{drone.price}</div>
                                            </div>
                                            <ChevronRight size={16} className="text-gray-600 group-hover:text-[#FFB600] transition-colors self-center flex-shrink-0" />
                                        </div>
                                    </div>
                                ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Equipment;