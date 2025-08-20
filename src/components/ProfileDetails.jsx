import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";

export default function ProfileDetails() {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ✅ Mock Data (replace with API later)
        const mockData = {
            fullName: "Nandha Kumar",
            profession: "Notary Public",
            email: "nandha@example.com",
            phoneNumber: "+91-9876543210",
            city: "Chennai",
            state: "Tamil Nadu",
            about: "Experienced notary with 10+ years of practice in legal documentation, agreements, and property verification. Trusted by 500+ clients.",
            services: [
                "Document Verification",
                "Affidavit",
                "Property Agreement",
                "Legal Consultation",
                "Will Drafting",
            ],
            profilePicture:
                "https://ui-avatars.com/api/?name=Nandha+Kumar&size=200&background=f97316&color=fff&bold=true",
        };

        setTimeout(() => {
            setUserData(mockData);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen text-xl font-semibold text-orange-600">
                Loading Profile...
            </div>
        );
    }

    if (!userData) {
        return (
            <div className="flex justify-center items-center h-screen text-red-500">
                Failed to load profile.
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 p-4">
            <div className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden">
                {/* Banner */}
                <div className="h-40 bg-gradient-to-l from-orange-500 to-orange-900 relative">
                    <img
                        src={userData.profilePicture}
                        alt="profile"
                        className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white absolute left-6 md:left-8 bottom-[-2rem] object-cover shadow-xl"
                    />
                </div>

                {/* Content */}
                <div className="p-6 pt-20">
                    {/* Name & Profession */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <User className="text-orange-600 w-6 h-6" />
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                                    {userData.fullName}
                                </h2>
                                <p className="text-lg text-gray-500">
                                    {userData.profession}
                                </p>
                            </div>
                        </div>
                        <button className="mt-4 sm:mt-0 inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">
                            Contact Now
                        </button>
                    </div>

                    {/* Contact Info */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <Mail className="text-orange-600 w-5 h-5" />
                            <div>
                                <h3 className="font-semibold text-gray-700">
                                    Email
                                </h3>
                                <p className="text-gray-600">
                                    {userData.email}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <Phone className="text-orange-600 w-5 h-5" />
                            <div>
                                <h3 className="font-semibold text-gray-700">
                                    Phone
                                </h3>
                                <p className="text-gray-600">
                                    {userData.phoneNumber}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <MapPin className="text-orange-600 w-5 h-5" />
                            <div>
                                <h3 className="font-semibold text-gray-700">
                                    City
                                </h3>
                                <p className="text-gray-600">{userData.city}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <MapPin className="text-orange-600 w-5 h-5" />
                            <div>
                                <h3 className="font-semibold text-gray-700">
                                    State
                                </h3>
                                <p className="text-gray-600">
                                    {userData.state}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* About */}
                    <div className="mt-8 bg-orange-50 p-5 rounded-xl border border-orange-100">
                        <h3 className="font-semibold text-gray-700 text-lg">
                            About
                        </h3>
                        <p className="text-gray-600 mt-2 leading-relaxed">
                            {userData.about}
                        </p>
                    </div>

                    {/* Services */}
                    {userData.services?.length > 0 && (
                        <div className="mt-8">
                            <h3 className="font-semibold text-gray-700 text-lg">
                                Services Offered
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {userData.services.map((service, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium shadow-sm hover:bg-orange-200 cursor-default"
                                    >
                                        {service}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
