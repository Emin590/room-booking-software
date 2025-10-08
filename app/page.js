"use client";
import { useState, useEffect } from "react";
import HomeComponent from "@/app/custom-components/HomeComponent";
import { getAllListings } from "@/actions";

export default function HomePage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRooms() {
      try {
        const data = await getAllListings();
        setRooms(data || []);
      } catch (error) {
        console.error('Failed to fetch rooms:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRooms();
  }, []);

  if (loading) {
    return <div>Loading rooms...</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <HomeComponent
          key={room.id}
          id={room.id}
          title={room.title}
          description={room.description}
          price={room.price}
          image={room.image}
        />
      ))}
    </div>
  );
}