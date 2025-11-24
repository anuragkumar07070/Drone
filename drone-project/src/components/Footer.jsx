import React, { useState } from "react";
import {
    Phone,
    Mail,
    MapPin,
    Send,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
    CheckCircle2,
    X,
    MessageSquare
} from "lucide-react";

const Footer = ({ showContactModal, setShowContactModal }) => {
    const [email, setEmail] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [subscribed, setSubscribed] = useState(false);
    const [contactFormSubmitted, setContactFormSubmitted] = useState(false);
    
    const [contactFormData, setContactFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        organization: "",
        message: ""
    });

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email && agreed) {
            setSubscribed(true);
            setTimeout(() => {
                setSubscribed(false);
                setEmail("");
                setAgreed(false);
            }, 3000);
        }
    };

    const handleContactFormChange = (e) => {
        setContactFormData({
            ...contactFormData,
            [e.target.name]: e.target.value
        });
    };

    const handleContactFormSubmit = (e) => {
        e.preventDefault();
        setContactFormSubmitted(true);
        setTimeout(() => {
            setContactFormSubmitted(false);
            setShowContactModal(false);
            setContactFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                organization: "",
                message: ""
            });
        }, 3000);
    };

    const volatusCompanies = [
        "Volatus Unmanned Services",
        "Volatus Drones Canada",
        "Volatus Drones",
        "Volatus Aérospatial",
        "Drone Delivery Canada",
        "Canadian Air National",
        "Synergy Aviation",
        "iRed",
        "UAVHUB",
        "The Drone Mentor",
        "Drones In Ed"
    ];

    const quickLinks = [
        { name: "About Us", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Industries", href: "#industries" },
        { name: "Equipment", href: "#equipment" },
        { name: "Academy", href: "#academy" }
    ];

    const socialMedia = [
        { icon: <Facebook size={20} />, color: "hover:bg-blue-600", href: "#" },
        { icon: <Twitter size={20} />, color: "hover:bg-sky-500", href: "#" },
        { icon: <Instagram size={20} />, color: "hover:bg-pink-600", href: "#" },
        { icon: <Linkedin size={20} />, color: "hover:bg-blue-700", href: "#" },
        { icon: <Youtube size={20} />, color: "hover:bg-red-600", href: "#" }
    ];

    return (
        <>
            <footer className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white pt-16 pb-8 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-20 left-20 w-96 h-96 bg-[#FFB600] rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-6 md:px-8">
                    {/* Main Footer Content */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                        
                        {/* THE VOLATUS AEROSPACE GROUP */}
                        <div>
                            <h3 className="text-xl font-bold text-[#FFB600] mb-4 uppercase">
                                The Volatus Aerospace Group
                            </h3>
                            <ul className="space-y-2">
                                {volatusCompanies.map((company, index) => (
                                    <li key={index}>
                                        <a
                                            href="#"
                                            className="text-gray-400 hover:text-[#FFB600] transition-colors text-sm"
                                        >
                                            {company}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* QUICK LINKS */}
                        <div>
                            <h3 className="text-xl font-bold text-[#FFB600] mb-4 uppercase">
                                Quick Links
                            </h3>
                            <ul className="space-y-2">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href={link.href}
                                            className="text-gray-400 hover:text-[#FFB600] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {/* Social Media */}
                            <div className="mt-6">
                                <h4 className="text-sm font-bold text-white mb-3">Follow Us</h4>
                                <div className="flex gap-2">
                                    {socialMedia.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.href}
                                            className={`w-10 h-10 rounded-lg bg-gray-800/50 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white ${social.color} hover:border-transparent transition-all duration-300 transform hover:scale-110`}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* CONTACT */}
                        <div>
                            <h3 className="text-xl font-bold text-[#FFB600] mb-4 uppercase">
                                Contact
                            </h3>
                            <div className="space-y-4 mb-6">
                                <a
                                    href="tel:833-865-2887"
                                    className="flex items-center gap-3 text-gray-400 hover:text-[#FFB600] transition-colors group"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FFB600] to-[#FFA500] flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Phone size={18} className="text-black" />
                                    </div>
                                    <span className="text-lg font-semibold">833-865-2887</span>
                                </a>
                                
                                <a
                                    href="mailto:info@dronetech.com"
                                    className="flex items-center gap-3 text-gray-400 hover:text-[#FFB600] transition-colors group"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Mail size={18} className="text-white" />
                                    </div>
                                    <span className="text-sm">info@dronetech.com</span>
                                </a>

                                <div className="flex items-start gap-3 text-gray-400">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                                        <MapPin size={18} className="text-white" />
                                    </div>
                                    <div className="text-sm">
                                        <p>123 Drone Street</p>
                                        <p>Tech City, TC 12345</p>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Us Button */}
                            <button
                                onClick={() => setShowContactModal(true)}
                                className="w-full py-3 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-xl hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <MessageSquare size={18} />
                                Contact Us
                            </button>
                        </div>

                        {/* NEWSLETTER */}
                        <div>
                            <h3 className="text-xl font-bold text-[#FFB600] mb-4 uppercase">
                                Volatus Aerospace Corp. Newsletter
                            </h3>
                            
                            {subscribed ? (
                                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6 text-center">
                                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <CheckCircle2 size={32} className="text-white" />
                                    </div>
                                    <p className="text-green-400 font-semibold">Subscribed!</p>
                                    <p className="text-gray-400 text-xs mt-1">Thank you for subscribing</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubscribe} className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Email ID"
                                            required
                                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                        />
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <input
                                            type="checkbox"
                                            id="agree"
                                            checked={agreed}
                                            onChange={(e) => setAgreed(e.target.checked)}
                                            required
                                            className="mt-1 w-4 h-4 rounded border-gray-700 bg-gray-800/50 text-[#FFB600] focus:ring-[#FFB600] focus:ring-offset-0"
                                        />
                                        <label htmlFor="agree" className="text-xs text-gray-400">
                                            I agree to be contacted for news and promotions
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={!agreed}
                                        className="w-full py-3 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-xl hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        <Send size={18} />
                                        Subscribe
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-800 mb-6"></div>

                    {/* Bottom Footer */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-500 text-sm">
                            © 2025 Volatus Aerospace Corp. All Rights Reserved.
                        </div>
                        
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-gray-500 hover:text-[#FFB600] transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-gray-500 hover:text-[#FFB600] transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="text-gray-500 hover:text-[#FFB600] transition-colors">
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Contact Modal */}
            {showContactModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
                    <div className="relative w-full max-w-2xl bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border-2 border-gray-700 shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowContactModal(false)}
                            className="absolute top-4 right-4 p-2 rounded-xl bg-gray-800 border border-gray-700 text-gray-400 hover:text-white hover:border-[#FFB600] transition-all duration-300 z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8">
                            <div className="text-center mb-6">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFB600] to-[#FFA500] rounded-2xl mb-4">
                                    <MessageSquare size={32} className="text-black" />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-2">Get In Touch</h2>
                                <p className="text-gray-400">Fill out the form below and we'll get back to you soon</p>
                            </div>

                            {contactFormSubmitted ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                    <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-4 animate-bounce">
                                        <CheckCircle2 size={48} className="text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                                    <p className="text-gray-400 text-center">Your message has been sent successfully. We'll contact you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleContactFormSubmit} className="space-y-5">
                                    {/* First Name & Last Name */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-300 mb-2">First Name *</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={contactFormData.firstName}
                                                onChange={handleContactFormChange}
                                                required
                                                placeholder="John"
                                                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-300 mb-2">Last Name *</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={contactFormData.lastName}
                                                onChange={handleContactFormChange}
                                                required
                                                placeholder="Doe"
                                                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={contactFormData.email}
                                            onChange={handleContactFormChange}
                                            required
                                            placeholder="john.doe@example.com"
                                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                        />
                                    </div>

                                    {/* Phone Number */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={contactFormData.phone}
                                            onChange={handleContactFormChange}
                                            required
                                            placeholder="+1 (555) 000-0000"
                                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                        />
                                    </div>

                                    {/* Organization */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">Organisation (If any)</label>
                                        <input
                                            type="text"
                                            name="organization"
                                            value={contactFormData.organization}
                                            onChange={handleContactFormChange}
                                            placeholder="Your Company Name"
                                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all"
                                        />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-300 mb-2">Message *</label>
                                        <textarea
                                            name="message"
                                            value={contactFormData.message}
                                            onChange={handleContactFormChange}
                                            required
                                            rows="5"
                                            placeholder="Tell us about your needs..."
                                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB600] focus:ring-2 focus:ring-[#FFB600]/20 transition-all resize-none"
                                        ></textarea>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-gradient-to-r from-[#FFB600] to-[#FFA500] text-black font-bold rounded-xl hover:shadow-lg hover:shadow-[#FFB600]/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <Send size={20} />
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

          
        </>
    );
};

export default Footer;