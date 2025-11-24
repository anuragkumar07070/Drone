import React, { useState } from "react";
import {
    GraduationCap,
    Award,
    BookOpen,
    Rocket,
    Shield,
    Target,
    Users,
    Map,
    School,
    ChevronRight,
    CheckCircle2,
    Clock,
    Star,
    Sparkles,
    TrendingUp,
    X,
    Calendar,
    BarChart,
    Video,
    FileText
} from "lucide-react";

const Academy = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [hoveredCategory, setHoveredCategory] = useState(null);

    const categories = [
        {
            icon: <Award size={32} strokeWidth={1.5} />,
            title: "Drone Pilot Certification",
            color: "from-yellow-500 to-orange-500",
            gradient: "bg-gradient-to-br from-yellow-500/10 to-orange-500/10",
            description: "Official certifications for professional pilots",
            courses: [
                { 
                    name: "Advanced RPAS Certification", 
                    level: "Advanced", 
                    duration: "40 hrs", 
                    students: "2,500+",
                    details: "Comprehensive training covering advanced flight operations, risk management, and commercial applications. Industry-recognized certification for professional drone pilots.",
                    modules: ["Advanced Flight Theory", "Risk Assessment", "Commercial Operations", "Legal Compliance"],
                    price: "$1,200"
                },
                { 
                    name: "Level 1 Certification", 
                    level: "Beginner", 
                    duration: "20 hrs", 
                    students: "5,000+",
                    details: "Foundation course for aspiring drone pilots. Learn basic flight controls, safety procedures, and regulations.",
                    modules: ["Basics of Flight", "Safety Protocols", "Drone Regulations", "Practical Flying"],
                    price: "$600"
                },
                { 
                    name: "GVC (Ground Vehicle Control)", 
                    level: "Intermediate", 
                    duration: "16 hrs", 
                    students: "1,200+",
                    details: "Specialized training for ground-based drone operations and mobile command centers.",
                    modules: ["Mobile Operations", "Ground Control Systems", "Communications", "Field Deployment"],
                    price: "$800"
                },
                { 
                    name: "A2 CofC (Certificate of Competency)", 
                    level: "Intermediate", 
                    duration: "24 hrs", 
                    students: "3,000+",
                    details: "European standard certification for drone operations in the A2 category.",
                    modules: ["EU Regulations", "A2 Operations", "Risk Mitigation", "Practical Assessment"],
                    price: "$900"
                },
                { 
                    name: "Part 107 (FAA)", 
                    level: "Professional", 
                    duration: "32 hrs", 
                    students: "4,500+",
                    details: "FAA-approved commercial drone pilot certification for US operations.",
                    modules: ["Airspace Classification", "Weather Systems", "Aeronautical Charts", "FAA Regulations"],
                    price: "$1,000"
                }
            ]
        },
        {
            icon: <Map size={32} strokeWidth={1.5} />,
            title: "GIS & Remote Sensing",
            color: "from-blue-500 to-cyan-500",
            gradient: "bg-gradient-to-br from-blue-500/10 to-cyan-500/10",
            description: "Advanced mapping and data analysis",
            courses: [
                { 
                    name: "Thermography", 
                    level: "Advanced", 
                    duration: "24 hrs", 
                    students: "800+",
                    details: "Master thermal imaging technology for inspections, energy audits, and emergency response.",
                    modules: ["Thermal Physics", "IR Camera Operation", "Data Analysis", "Reporting"],
                    price: "$1,100"
                },
                { 
                    name: "LiDAR Mapping", 
                    level: "Advanced", 
                    duration: "28 hrs", 
                    students: "600+",
                    details: "Advanced 3D mapping using LiDAR technology for surveying and modeling.",
                    modules: ["LiDAR Fundamentals", "Point Cloud Processing", "3D Modeling", "Accuracy Analysis"],
                    price: "$1,400"
                },
                { 
                    name: "Photogrammetry", 
                    level: "Intermediate", 
                    duration: "20 hrs", 
                    students: "1,500+",
                    details: "Create accurate 3D models and maps from aerial photographs.",
                    modules: ["Image Acquisition", "Processing Software", "Orthomosaics", "Volume Calculations"],
                    price: "$950"
                },
                { 
                    name: "Multispectral Imaging", 
                    level: "Advanced", 
                    duration: "24 hrs", 
                    students: "700+",
                    details: "Agricultural analysis using multispectral sensors for crop health monitoring.",
                    modules: ["Sensor Technology", "NDVI Analysis", "Crop Health Assessment", "Precision Agriculture"],
                    price: "$1,200"
                },
                { 
                    name: "Creative Media Production", 
                    level: "Beginner", 
                    duration: "16 hrs", 
                    students: "2,000+",
                    details: "Professional aerial photography and videography for commercial projects.",
                    modules: ["Camera Settings", "Composition", "Post-Production", "Client Management"],
                    price: "$700"
                }
            ]
        },
        {
            icon: <Shield size={32} strokeWidth={1.5} />,
            title: "Public Safety & Military",
            color: "from-red-500 to-rose-600",
            gradient: "bg-gradient-to-br from-red-500/10 to-rose-500/10",
            description: "Emergency response and tactical operations",
            courses: [
                { 
                    name: "Zero to Hero Program", 
                    level: "Beginner", 
                    duration: "60 hrs", 
                    students: "1,000+",
                    details: "Complete training program from basic flying to professional public safety operations.",
                    modules: ["Flight Basics", "Emergency Procedures", "Public Safety Applications", "Certification Prep"],
                    price: "$2,500"
                },
                { 
                    name: "Search & Rescue Operations", 
                    level: "Advanced", 
                    duration: "32 hrs", 
                    students: "500+",
                    details: "Specialized training for emergency search and rescue missions using drones.",
                    modules: ["Search Patterns", "Thermal Imaging", "Night Operations", "Incident Command"],
                    price: "$1,500"
                },
                { 
                    name: "Police & First Responders", 
                    level: "Professional", 
                    duration: "40 hrs", 
                    students: "800+",
                    details: "Law enforcement applications including scene documentation and surveillance.",
                    modules: ["Evidence Collection", "Scene Mapping", "Tactical Operations", "Legal Considerations"],
                    price: "$1,800"
                },
                { 
                    name: "Tactical FPV", 
                    level: "Advanced", 
                    duration: "28 hrs", 
                    students: "400+",
                    details: "First-person view operations for tactical and confined space missions.",
                    modules: ["FPV Systems", "Confined Spaces", "Tactical Maneuvers", "Equipment Selection"],
                    price: "$1,300"
                },
                { 
                    name: "Task Force Drone Operations", 
                    level: "Professional", 
                    duration: "48 hrs", 
                    students: "300+",
                    details: "Elite-level training for coordinated multi-drone operations in critical situations.",
                    modules: ["Multi-Drone Coordination", "Strategic Planning", "Command Systems", "Mission Execution"],
                    price: "$2,200"
                }
            ]
        },
        {
            icon: <Rocket size={32} strokeWidth={1.5} />,
            title: "Advanced Applications",
            color: "from-purple-500 to-pink-500",
            gradient: "bg-gradient-to-br from-purple-500/10 to-pink-500/10",
            description: "Cutting-edge drone technologies",
            courses: [
                { 
                    name: "Beyond Visual Line of Sight (BVLOS)", 
                    level: "Advanced", 
                    duration: "36 hrs", 
                    students: "400+",
                    details: "Master extended range operations beyond visual line of sight with proper authorization.",
                    modules: ["BVLOS Regulations", "Detect & Avoid Systems", "Mission Planning", "Authorization Process"],
                    price: "$1,600"
                },
                { 
                    name: "Fixed-Wing Operations", 
                    level: "Advanced", 
                    duration: "32 hrs", 
                    students: "350+",
                    details: "Professional training for fixed-wing UAV operations and long-range missions.",
                    modules: ["Fixed-Wing Aerodynamics", "Launch & Recovery", "Mission Planning", "Data Collection"],
                    price: "$1,500"
                },
                { 
                    name: "Remote Operations", 
                    level: "Intermediate", 
                    duration: "24 hrs", 
                    students: "600+",
                    details: "Control drones from remote locations using advanced communication systems.",
                    modules: ["Communication Links", "Remote Piloting", "Latency Management", "Emergency Procedures"],
                    price: "$1,100"
                },
                { 
                    name: "Nesting Stations & Automated Systems", 
                    level: "Advanced", 
                    duration: "28 hrs", 
                    students: "250+",
                    details: "Deploy and manage automated drone stations for continuous operations.",
                    modules: ["Automation Systems", "Station Management", "Scheduling", "Maintenance Protocols"],
                    price: "$1,400"
                }
            ]
        },
        {
            icon: <Target size={32} strokeWidth={1.5} />,
            title: "Sector-Specific Programs",
            color: "from-green-500 to-emerald-600",
            gradient: "bg-gradient-to-br from-green-500/10 to-emerald-500/10",
            description: "Industry-tailored training solutions",
            courses: [
                { 
                    name: "The Drone Mentor", 
                    level: "All Levels", 
                    duration: "Ongoing", 
                    students: "3,000+",
                    details: "Personalized mentorship program with experienced drone professionals.",
                    modules: ["Career Guidance", "Business Development", "Advanced Techniques", "Industry Networking"],
                    price: "$300/month"
                },
                { 
                    name: "Inspections Specialist", 
                    level: "Intermediate", 
                    duration: "24 hrs", 
                    students: "900+",
                    details: "Infrastructure inspection techniques for buildings, bridges, and industrial facilities.",
                    modules: ["Inspection Standards", "Defect Identification", "Reporting", "Safety Protocols"],
                    price: "$1,000"
                },
                { 
                    name: "Agriculture & Precision Farming", 
                    level: "Intermediate", 
                    duration: "28 hrs", 
                    students: "1,100+",
                    details: "Agricultural applications including crop monitoring, spraying, and yield optimization.",
                    modules: ["Crop Analysis", "Spraying Operations", "Data Management", "ROI Optimization"],
                    price: "$1,150"
                },
                { 
                    name: "Bespoke Custom Courses", 
                    level: "Custom", 
                    duration: "Variable", 
                    students: "500+",
                    details: "Tailored training programs designed for your specific industry needs and requirements.",
                    modules: ["Needs Assessment", "Custom Curriculum", "Flexible Scheduling", "Ongoing Support"],
                    price: "Contact Us"
                }
            ]
        },
        {
            icon: <School size={32} strokeWidth={1.5} />,
            title: "Education Programs",
            color: "from-indigo-500 to-blue-600",
            gradient: "bg-gradient-to-br from-indigo-500/10 to-blue-500/10",
            description: "Youth and educational initiatives",
            courses: [
                { 
                    name: "SEAR Program (Schools)", 
                    level: "Youth", 
                    duration: "12 weeks", 
                    students: "2,500+",
                    details: "School-based program introducing STEM concepts through drone technology.",
                    modules: ["STEM Fundamentals", "Drone Basics", "Team Projects", "Competition Prep"],
                    price: "$450"
                },
                { 
                    name: "Youth Drone Camps", 
                    level: "Youth", 
                    duration: "5 days", 
                    students: "5,000+",
                    details: "Exciting summer camps teaching kids drone flying, building, and programming.",
                    modules: ["Drone Assembly", "Flight Training", "Coding Basics", "Team Challenges"],
                    price: "$350"
                },
                { 
                    name: "MyDrone Program", 
                    level: "Youth", 
                    duration: "8 weeks", 
                    students: "3,500+",
                    details: "Build your own drone from scratch and learn programming fundamentals.",
                    modules: ["Electronics Basics", "Assembly", "Programming", "First Flight"],
                    price: "$500"
                },
                { 
                    name: "Drones in the Classroom", 
                    level: "Educators", 
                    duration: "16 hrs", 
                    students: "1,800+",
                    details: "Teacher training program for integrating drones into curriculum.",
                    modules: ["Curriculum Integration", "Safety Management", "Lesson Planning", "Resource Materials"],
                    price: "$400"
                }
            ]
        }
    ];

    const getLevelColor = (level) => {
        switch(level) {
            case "Beginner": return "text-green-400 bg-green-500/10 border-green-500/30";
            case "Intermediate": return "text-blue-400 bg-blue-500/10 border-blue-500/30";
            case "Advanced": return "text-purple-400 bg-purple-500/10 border-purple-500/30";
            case "Professional": return "text-orange-400 bg-orange-500/10 border-orange-500/30";
            case "Youth": return "text-pink-400 bg-pink-500/10 border-pink-500/30";
            case "Educators": return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30";
            default: return "text-gray-400 bg-gray-500/10 border-gray-500/30";
        }
    };

    return (
        <section 
            id="academy" 
            className="relative w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-40 right-40 w-96 h-96 bg-[#FFB600] rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-40 left-40 w-96 h-96 bg-purple-500 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-8">
                
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
                        Drone <span className="text-[#FFB600]">Academy</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        Industry-leading certification programs and specialized training courses. 
                        From beginner pilots to advanced professionals, we've got you covered.
                    </p>
                    
                    {/* Stats */}
                    <div className="flex justify-center gap-8 mt-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#FFB600]">10,000+</div>
                            <div className="text-sm text-gray-500">Students Trained</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#FFB600]">30+</div>
                            <div className="text-sm text-gray-500">Courses Available</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#FFB600]">95%</div>
                            <div className="text-sm text-gray-500">Success Rate</div>
                        </div>
                    </div>
                </div>

                {/* Categories Grid with Expansion */}
                <div className="flex gap-6">
                    
                    {/* Main Grid/Expanded Area */}
                    <div className={`transition-all duration-500 ${selectedCategory ? 'w-2/3' : 'w-full'}`}>
                        <div className={`grid ${selectedCategory ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                            {categories.map((category, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedCategory(selectedCategory?.title === category.title ? null : category)}
                                    onMouseEnter={() => !selectedCategory && setHoveredCategory(index)}
                                    onMouseLeave={() => setHoveredCategory(null)}
                                    className={`group cursor-pointer rounded-2xl border-2 transition-all duration-500 relative overflow-hidden ${
                                        selectedCategory?.title === category.title
                                            ? 'col-span-1 row-span-1 border-[#FFB600] bg-gradient-to-br from-gray-800/90 to-gray-900/90 shadow-2xl shadow-[#FFB600]/30'
                                            : selectedCategory
                                            ? 'hidden'
                                            : 'border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600]/50 hover:bg-gray-800/60 hover:scale-102 p-6'
                                    } ${selectedCategory?.title === category.title ? 'p-8' : ''}`}
                                >
                                    {/* Regular Card View */}
                                    {!selectedCategory && (
                                        <>
                                            <div className={`absolute inset-0 ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                            <div className="relative z-10">
                                                <div className={`inline-flex items-center justify-center w-14 h-12 rounded-xl mb-4 transition-all duration-500 ${
                                                    hoveredCategory === index
                                                        ? 'bg-gray-800/80 text-[#FFB600] scale-110 rotate-6'
                                                        : 'bg-gray-800/80 text-[#FFB600]'
                                                }`}>
                                                    {category.icon}
                                                </div>
                                                <h3 className="text-xl font-bold mb-2 text-gray-200 group-hover:text-white transition-colors">
                                                    {category.title}
                                                </h3>
                                                <p className="text-sm mb-3 text-gray-500 group-hover:text-gray-400 transition-colors">
                                                    {category.description}
                                                </p>
                                                <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 group-hover:text-[#FFB600]">
                                                    <BookOpen size={14} />
                                                    <span>{category.courses.length} Courses</span>
                                                </div>
                                            </div>
                                            <div className="absolute top-6 right-6 transform transition-all duration-300 group-hover:translate-x-1">
                                                <ChevronRight size={20} className="text-gray-600 group-hover:text-[#FFB600]" />
                                            </div>
                                        </>
                                    )}

                                    {/* Expanded Card View */}
                                    {selectedCategory?.title === category.title && (
                                        <div className="relative z-10">
                                            {/* Header */}
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center gap-4">
                                                    <div className={`flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                                                        {React.cloneElement(category.icon, { size: 40 })}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-3xl font-bold text-[#FFB600] mb-1">{category.title}</h3>
                                                        <p className="text-gray-400 text-sm">{category.description}</p>
                                                    </div>
                                                </div>
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedCategory(null);
                                                    }}
                                                    className="p-3 rounded-xl border-2 border-gray-600 text-gray-400 hover:border-[#FFB600] hover:text-[#FFB600] hover:bg-[#FFB600]/5 transition-all duration-300"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            {/* Courses Grid */}
                                            <div className="grid gap-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#FFB600]/50 scrollbar-track-gray-800/50">
                                                {category.courses.map((course, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="group/course p-5 rounded-xl border-2 border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600] hover:bg-gray-800/60 transition-all duration-300"
                                                    >
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div className="flex-1">
                                                                <h4 className="text-xl font-bold text-white mb-2 group-hover/course:text-[#FFB600] transition-colors">
                                                                    {course.name}
                                                                </h4>
                                                                <p className="text-gray-400 text-sm mb-3">{course.details}</p>
                                                                <div className="flex items-center gap-3 flex-wrap mb-3">
                                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(course.level)}`}>
                                                                        {course.level}
                                                                    </span>
                                                                    <div className="flex items-center gap-1 text-gray-400 text-sm">
                                                                        <Clock size={14} />
                                                                        <span>{course.duration}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-1 text-gray-400 text-sm">
                                                                        <Users size={14} />
                                                                        <span>{course.students}</span>
                                                                    </div>
                                                                </div>

                                                                {/* Modules */}
                                                                <div className="mb-3">
                                                                    <h5 className="text-xs font-bold text-gray-500 mb-2">Course Modules:</h5>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        {course.modules.map((module, mIdx) => (
                                                                            <div key={mIdx} className="flex items-center gap-1 px-2 py-1 bg-gray-800/50 rounded text-xs text-gray-400">
                                                                                <CheckCircle2 size={12} className="text-green-400" />
                                                                                {module}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Price & CTA */}
                                                        <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                                                            <div className="text-2xl font-bold text-[#FFB600]">{course.price}</div>
                                                            <button className="px-6 py-2 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black rounded-lg font-bold hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300 text-sm">
                                                                Enroll Now →
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Sidebar - List of Other Categories */}
                    {selectedCategory && (
                        <div className="w-1/3 flex flex-col gap-3 transition-all duration-500">
                            {categories
                                .filter(cat => cat.title !== selectedCategory.title)
                                .map((category, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedCategory(category)}
                                        className="group cursor-pointer p-4 rounded-xl border-2 border-gray-700/50 bg-gray-900/40 hover:border-[#FFB600]/50 hover:bg-gray-800/60 transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-800/80 text-[#FFB600] group-hover:scale-110 transition-transform">
                                                {React.cloneElement(category.icon, { size: 24 })}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors truncate">
                                                    {category.title}
                                                </h4>
                                                <p className="text-xs text-gray-500 group-hover:text-[#FFB600] transition-colors">
                                                    {category.courses.length} courses
                                                </p>
                                            </div>
                                            <ChevronRight size={16} className="text-gray-600 group-hover:text-[#FFB600] transition-colors" />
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

export default Academy;