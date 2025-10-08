"use server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { getSession } from "./login"; // Import your getSession function


export async function BookRoom(roomId) {
  const session = await getSession();

  if (!session?.userId) {
    return { success: false, error: "You must be logged in to book a listing" };
  }

  // Find the listing and ensure it's available
  const listing = await prisma.listing.findUnique({
    where: { id: roomId },
  });

  if (!listing || !listing.isAvailable) {
    return { success: false, error: "Room not available" };
  }

  // Create the booking
  await prisma.booking.create({
    data: {
      guest: { connect: { id: session.userId } },
      listing: { connect: { id: roomId } },
      checkIn: new Date(),
      checkOut: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      totalPrice: listing.price, // Use listing price
      guests: 1,
    },
  });

  // Mark listing as unavailable
  await prisma.listing.update({
    where: { id: roomId },
    data: { isAvailable: false },
  });

  return { success: true, message: "Room booked successfully" };
}

export async function getUserBookings(userId) {
  if (!userId) return null;

  return await prisma.booking.findMany({
    where: { guestId: userId },
    include: {
      listing: true,
      guest: true
    }
  });
}

export async function CreateRoomAction(formData) {
  try {
    // Extract form data EXACTLY like handleLogin
    const title = formData.get("title");
    const description = formData.get("description");
    const location = formData.get("location");
    const guests = parseInt(formData.get("guests"));
    const bedrooms = parseInt(formData.get("bedrooms"));
    const bathrooms = parseInt(formData.get("bathrooms"));
    const area = formData.get("area");
    const price = parseFloat(formData.get("price"));
    const image = formData.get("image");
    const amenities = formData.getAll("amenities");

    // Get session
    const session = await getSession();
    
    if (!session?.loggedIn || !session.userId) {
      return { success: false, error: 'You must be logged in to create a listing' };
    }
    

    const ownerId = session.userId;

    // Create listing in database   

    const listing = await prisma.listing.create({
      data: {
        title,
        description,
        location,
        guests,
        bedrooms,
        bathrooms,
        area,
        price,
        image: image || "", // Use 'image' not 'imageUrls'
        owner: { connect: { id: ownerId } },
      },
    });

    return { success: true, listing };
  } catch (error) {
    console.error('Create room error:', error);
    return { success: false, error: "Failed to create room" };
  }
}

export async function getMyListings(userId) {
  if (!userId) return [];
  return await prisma.listing.findMany({
    where: { ownerId: userId }, // ✅ Change from 'userId' to 'ownerId'
  });
} 

export async function getAllListings() {
  try {
    const listings = await prisma.listing.findMany({
      where: { isAvailable: true },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        image: true,
        location: true,
        guests: true,
        bedrooms: true,
        bathrooms: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    return listings;
  } catch (error) {
    console.error('Error in getAllListings:', error);
    return [];
  }
}

export async function getListingById(id) {
  console.log('🔍 [getListingById] START - ID:', id);
  
  // Check if prisma is defined
  if (!prisma) {
    console.error('❌ [getListingById] prisma is not defined');
    return null;
  }

  try {
    console.log('🔍 [getListingById] Executing database query...');
    
    const listing = await prisma.listing.findUnique({
      where: { id: id, isAvailable: true }, // Ensure id is a string
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        image: true,
        location: true,
        guests: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
        rating: true,
        reviewCount: true,
        isAvailable: true,
        amenities: true,
        owner: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    });

    console.log('✅ [getListingById] Database query completed');
    console.log('📦 [getListingById] Fetched listing:', listing);
    
    return listing;
  } catch (error) {
    console.error('❌ [getListingById] Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return null;
  }
}

