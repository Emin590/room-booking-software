export default function MyBookingsComponent({ id, guestId, listingId }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold text-lg">Booking ID: {id}</h3>
      <p>Guest ID: {guestId}</p>
      <p>Listing ID: {listingId}</p>
    </div>
  );
}
