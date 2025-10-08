"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CreateRoomAction } from "@/actions";

const AMENITIES = [
  "WiFi", "Kitchen", "Parking", "TV", "AC", "Heating", 
  "Washer", "Elevator", "Pool", "Gym", "Hot Tub", "BBQ",
  "Pet Friendly", "Garden", "Beach Access", "Ocean View"
];

export default function CreateRoomPage() {
    const [guests, setGuests] = useState(1);
    const [selectedAmenities, setSelectedAmenities] = useState([]);

    const handleAmenityChange = (amenity) => {
        setSelectedAmenities(prev => 
            prev.includes(amenity) 
                ? prev.filter(a => a !== amenity) // Remove if already selected
                : [...prev, amenity] // Add if not selected
        );
    }; // ← Added missing closing bracket and semicolon

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        
        // Add amenities to formData
        selectedAmenities.forEach(amenity => {
            formData.append('amenities', amenity);
        });
        
        // Add guests to formData (since it's from state, not form)
        formData.append('guests', guests.toString());
        
        const result = await CreateRoomAction(formData);

        if (result.success) {
            // Redirect on success
            window.location.href = "/";
        } else {
            console.error(result.error);
            alert(result.error);
        }
    }; // ← Added missing closing bracket and semicolon

    return (
        <div className="min-h-screen p-4 pt-20 mb-8">
            <div className="max-w-lg mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-center">Create a New Room</h1>
                <form onSubmit={handleFormSubmit} className="bg-white p-6 rounded-lg shadow-md">
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="title">Room Title</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" id="title" name="title" placeholder="Enter room title" />
                    </div>
                    <div className="mb-4">
                        <label className="resize-y block text-gray-700 font-semibold mb-2" htmlFor="description">Description</label>
                        <textarea className="w-full h-16 min-h-16 max-h-32 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y" id="description" name="description" placeholder="Enter short room description" />
                    </div>
                    
                    {/* Amenities Section */}
                    <div className="mb-6">
                        <label className="block text-gray-700 font-semibold mb-3">Amenities</label>
                        <div className="grid grid-cols-2 gap-3">
                            {AMENITIES.map((amenity) => (
                                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedAmenities.includes(amenity)}
                                        onChange={() => handleAmenityChange(amenity)}
                                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-gray-700">{amenity}</span>
                                </label>
                            ))}
                        </div>
                        <p className="text-sm text-gray-500 mt-2">
                            Selected: {selectedAmenities.length} amenities
                        </p>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="location">Location</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" id="location" name="location" placeholder="Enter room location" />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="price">Price per night</label>
                        <input className="w-64 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="number" id="price" name="price" placeholder="$" max="999"/>
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 font-semibold mb-4">
                            Maximum Guests: <span className="text-blue-600 font-bold">{guests}</span>
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={guests}
                            onChange={(e) => setGuests(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                            <span>1</span>
                            <span>10</span>
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="image">Image</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="url" id="image" name="image" placeholder="Enter room image URL" />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="bedrooms">Bedrooms</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="number" id="bedrooms" name="bedrooms" placeholder="Enter number of bedrooms" max="10" />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="bathrooms">Bathrooms</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="number" id="bathrooms" name="bathrooms" placeholder="Enter number of bathrooms" max="5" />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2" htmlFor="area">Area</label>
                        <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="number" id="area" name="area" placeholder="m²" />
                    </div>
                    
                    <Button type="submit" className="w-full text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                        Create Room
                    </Button>
                </form>
            </div>
        </div>
    );
}