import { getMyListings } from "@/actions";
import { getSession } from "@/login"; // Your custom session handler
import MyListingsComponent from "@/app/custom-components/MyListingsComponent";

export default async function MyRooms() {
  // Get session from your custom login system
  const session = await getSession();
  
  if (!session?.userId) {
    return <div>Please log in to view your rooms</div>;
  }

  try {
    // Fetch rooms using your userId from session
    const rooms = await getMyListings(session.userId);
    
    console.log('Fetched rooms:', rooms);

    if (!rooms || rooms.length === 0) {
      return <div>You haven't created any rooms yet</div>;
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <MyListingsComponent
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
  } catch (error) {
    console.error('Error fetching rooms:', error);
    return <div>Error loading your rooms</div>;
  }
}