import ReservationItem from "./ReservationItem";

export default function ReservationList({ reservations, onDelete }) {
  return (
    <div id="reservations-section">
      <h2>Your Reservations</h2>
      <ul className="reservations-list">
        {reservations.map((res) => (
          <ReservationItem
            key={res._id}
            reservation={res}
            onDelete={() => onDelete(res._id)}
          />
        ))}
      </ul>
    </div>
  );
}
