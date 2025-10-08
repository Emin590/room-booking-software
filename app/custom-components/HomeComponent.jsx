"use client";
import { Button } from "@/components/ui/button";

export default function HomeComponent(props) {
    return (
        <div className="p-8">
            <div className="max-w-md mx-auto">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    <img 
                        src={props.image} 
                        alt="Room"
                        className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{props.title}</h3>
                        <p className="text-gray-600 mb-4">{props.description}</p>
                        <div className="flex items-center justify-between gap-4">
                            {/* Price on the left */}
                            <div className="flex items-baseline gap-1">
                                <span className="font-bold text-2xl">${props.price}</span>
                                <span className="text-gray-500 text-sm">/ night</span>
                            </div>
                            {/* Button on the right */}
                            <Button 
                                onClick={() => window.location.href = `/book/${props.id}`}
                                className="text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap"
                            >
                                Read more
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}