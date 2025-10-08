// rooms.js
const rooms = [
  {
    id: 0,
    title: "Modern Apartment",
    description: "A beautiful modern apartment in the city center with stunning views and all amenities included.",
    price: 89,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    area: "45 m²",
    rating: 4.8,
    reviews: 12,
    amenities: ["WiFi", "Kitchen", "Parking", "TV", "AC", "Heating", "Washer", "Elevator"],
    host: {
      name: "Sarah Johnson",
      joined: "2022",
      verified: true
    },
    location: "Downtown, City Center"
  },
  {
    id: 1,
    title: "Cozy Cottage",
    description: "Charming countryside cottage with fireplace and garden. Perfect for a relaxing getaway.",
    price: 129,
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    area: "75 m²",
    rating: 4.9,
    reviews: 8,
    amenities: ["WiFi", "Kitchen", "Garden", "Fireplace", "Pet Friendly", "Free Parking", "BBQ Grill"],
    host: {
      name: "Mike Thompson",
      joined: "2021",
      verified: true
    },
    location: "Countryside, Green Valley"
  },
  {
    id: 2,
    title: "Luxury Villa",
    description: "Spacious luxury villa with private pool and panoramic mountain views. Perfect for families and groups.",
    price: 299,
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    area: "120 m²",
    rating: 4.7,
    reviews: 15,
    amenities: ["WiFi", "Kitchen", "Swimming Pool", "Parking", "TV", "AC", "Hot Tub", "Gym", "Garden"],
    host: {
      name: "Emma Wilson",
      joined: "2020",
      verified: true
    },
    location: "Hillside, Mountain View"
  },
  {
    id: 3,
    title: "City Studio",
    description: "Stylish and compact studio apartment in the heart of the city, perfect for solo travelers or couples.",
    price: 79,
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    area: "35 m²",
    rating: 4.5,
    reviews: 23,
    amenities: ["WiFi", "Kitchenette", "TV", "AC", "Heating", "Elevator", "City View"],
    host: {
      name: "Alex Chen",
      joined: "2023",
      verified: true
    },
    location: "City Center, Downtown"
  },
  {
    id: 4,
    title: "Beach House",
    description: "Stunning oceanfront house with direct beach access and breathtaking sea views from every room.",
    price: 399,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    area: "180 m²",
    rating: 4.9,
    reviews: 7,
    amenities: ["WiFi", "Kitchen", "Beach Access", "Parking", "TV", "AC", "Ocean View", "BBQ", "Patio", "Washer"],
    host: {
      name: "Lisa Rodriguez",
      joined: "2019",
      verified: true
    },
    location: "Beachfront, Ocean Side"
  }
];

export default rooms;