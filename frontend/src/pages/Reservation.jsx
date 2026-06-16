import { useEffect, useState } from "react";
import ReservationForm from "../components/ReservationForm";
import ReservationList from "../components/ReservationList";
import {
  fetchReservations,
  createReservation,
  deleteReservation,
} from "../utils/api";

export default function Reservation() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchReservations();
      setReservations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addReservation = async (reservation) => {
    try {
      setError("");
      const saved = await createReservation(reservation);
      setReservations((prev) => [saved, ...prev]);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteReservation(id);
      setReservations((prev) => prev.filter((res) => res._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="content">
      <div>
        <h1>Table Reservation & Registration</h1>
        <h2>Reserve Your Table in Advance</h2>
        <h3>We’d Love to Serve You!</h3>

        <p>
          Welcome to our online reservation system. Use this form to
          <b>book your table</b> and enjoy a <i>fine dining experience</i> with
          your family and friends at <u>Flavors of Lahore</u>.
        </p>

        <p>
          After completing your registration, our representative will contact
          you to confirm your booking.
        </p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <ReservationForm onAdd={addReservation} />

        {loading ? (
          <p>Loading reservations...</p>
        ) : (
          <ReservationList
            reservations={reservations}
            onDelete={handleDelete}
          />
        )}

        <h2>Our Timings</h2>
        <p>Here are our <b>restaurant hours</b> for your convenience:</p>
        <table border="1" cellpadding="8" class="styled-table">
          <tr>
            <th>Day</th>
            <th>Opening Time</th>
            <th>Closing Time</th>
          </tr>
          <tr>
            <td>Monday - Friday</td>
            <td>12:00 PM</td>
            <td>11:00 PM</td>
          </tr>
          <tr>
            <td>Saturday - Sunday</td>
            <td>1:00 PM</td>
            <td>12:00 AM</td>
          </tr>
        </table>

        <h2>Why Register Online?</h2>
        <ul>
          <li>Fast and easy booking process</li>
          <li>Guaranteed table availability</li>
          <li>Exclusive discounts for online reservations</li>
        </ul>

        <h2>Steps to Reserve a Table</h2>
        <ol>
          <li>Fill out the reservation form above</li>
          <li>Wait for a confirmation message</li>
          <li>Arrive on time and enjoy your meal!</li>
        </ol>
      </div>
    </main>
  );
}
