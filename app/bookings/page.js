import { getUserBookings } from "@/actions";
import { getSession } from "@/login"; // Your custom session handler
import MyBookingsComponent from "@/app/custom-components/MyBookingsComponent";

export default async function MyBookings() {
  // Get session from your custom login system
  const session = await getSession();
  
  if (!session?.userId) {
    return <div>Please log in to view your bookings</div>;
  }

  try {
    // Fetch bookings using your userId from session
    const bookings = await getUserBookings(session.userId);

    console.log('Fetched bookings:', bookings);

    if (!bookings || bookings.length === 0) {
      return <div>You haven't created any bookings yet</div>;
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {bookings.map((booking) => (
          <MyBookingsComponent
            key={booking.id}
            id={booking.id}
            guestId={booking.guestId}
            listingId={booking.listingId}
          />
        ))}
      </div>
    );
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return <div>Error loading your bookings</div>;
  }
}