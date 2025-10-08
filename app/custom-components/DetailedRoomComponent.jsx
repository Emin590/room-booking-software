// DetailedRoomComponent.jsx - Fix the amenities mapping
"use client";
import { Button } from "@/components/ui/button";
import { BookRoom } from "@/actions";

export default function DetailedRoomComponent({ room }) {
  if (!room) {
    return <div>No room data</div>;
  }

  const {
    id,
    title = "Untitled Listing",
    description = "No description available",
    price = 0,
    image,
    rating,
    reviewCount = 0,
    guests = 0,
    bedrooms = 0,
    bathrooms = 0,
    area = "N/A",
    amenities = []
  } = room;

  const imageUrl = image || `https://picsum.photos/600/400?random=${id || 'default'}`;

  // Fix amenities display - they are objects, not strings
  const hasAmenities = amenities && amenities.length > 0;

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative">
              <img 
                src={imageUrl} 
                alt={title}
                className="w-full h-80 lg:h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
                  ${price} / night
                </span>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">{title}</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      ⭐ {rating || "No rating"}
                    </span>
                    <span>•</span>
                    <span>{reviewCount} reviews</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    {description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg">👤</span>
                      <span>{guests} guests</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg">🛏️</span>
                      <span>{bedrooms} bedroom{bedrooms !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg">🚿</span>
                      <span>{bathrooms} bath{bathrooms !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg">📏</span>
                      <span>{area}</span>
                    </div>
                  </div>

                  {/* Fixed Amenities Section */}
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Amenities</h4>
                    {hasAmenities ? (
                      <div className="text-gray-600">
                        {amenities.length} amenity{amenities.length !== 1 ? 'ies' : ''} available
                      </div>
                    ) : (
                      <div className="text-gray-500">No amenities listed</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">${price}</div>
                    <div className="text-sm text-gray-600">per night • Free cancellation</div>
                  </div>
                    <Button
                      onClick={async () => {
                        const result = await BookRoom(id);
                        if (result.success) {
                          alert(result.message);
                          // Optional: refresh page or update state to mark room unavailable
                          window.location.href = '/';
                        } else {
                          alert(result.error);
                        }
                      }}
                      className="text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
                    >
                      Book
                    </Button>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}