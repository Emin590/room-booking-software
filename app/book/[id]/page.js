// app/book/[id]/page.js
"use client"
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import DetailedRoomComponent from '@/app/custom-components/DetailedRoomComponent';
import { getListingById } from "@/actions";

export default function BookPage() {
  const params = useParams();
  const roomId = params.id;
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRoom() {
      try {
        const foundRoom = await getListingById(roomId);
        console.log("Fetched room data:", foundRoom);
        
        // Ensure the data is properly serialized
        if (foundRoom) {
          // Create a clean, serializable object
          const serializedRoom = {
            ...foundRoom,
            amenities: foundRoom.amenities || [] // Ensure amenities is always an array
          };
          setRoom(serializedRoom);
        } else {
          setRoom(null);
        }
      } catch (error) {
        console.error('Error fetching room:', error);
        setRoom(null);
      } finally {
        setLoading(false);
      }
    }

    if (roomId) {
      fetchRoom();
    } else {
      setLoading(false);
    }
  }, [roomId]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-gray-500">Loading room details...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-red-500">Room not found</div>
          </div>
        </div>
      </div>
    );
  }

  console.log("Rendering with room:", room);
  return <DetailedRoomComponent room={room} />;
}