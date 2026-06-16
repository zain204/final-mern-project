import { useState, useEffect } from "react";
import ContactForm from "../components/ContactForm";
import MessageList from "../components/MessageList";
import { fetchContacts, createContact, deleteContact } from "../utils/api";

export default function ContactPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchContacts();
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addMessage = async (message) => {
    try {
      setError("");
      const saved = await createContact(message);
      setMessages((prev) => [saved, ...prev]);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteContact(id);
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="content">
      <div>
        <h1>Contact Us</h1>
        <h2>We’d Love to Hear From You!</h2>
        <h3>Reach Out Anytime</h3>

        <p>
          At <b>Flavors of Lahore</b>, we’re always happy to connect with our
          customers. Whether it’s about your recent dining experience, a
          catering inquiry, or just to say hello, feel free to contact us
          through the form below or visit us at our restaurant.
        </p>

        <p>
          Our <i>support team</i> is available 7 days a week to respond to your
          questions and feedback.
        </p>

        <p>
          You can also <u>call us directly</u> or send us a message through our
          social media pages listed below.
        </p>

        <hr />

        <h2>Our Contact Details</h2>
        <ul>
          <li>
            <b>Address:</b> 123 Food Street, Gulberg III, Lahore, Pakistan
          </li>
          <li><b>Phone:</b> +92 300 1234567</li>
          <li><b>Email:</b> info@flavorsoflahore.com</li>
        </ul>

        <hr />

        <h2>Opening Hours</h2>
        <table border="1" cellPadding="8" className="styled-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Opening Time</th>
              <th>Closing Time</th>
            </tr>
          </thead>
          <tbody>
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
          </tbody>
        </table>

        <h2>Send Us a Message</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <ContactForm onAdd={addMessage} />

        {loading ? (
          <p>Loading messages...</p>
        ) : (
          <MessageList messages={messages} onDelete={handleDelete} />
        )}

        <br /><br />
      </div>
    </main>
  );
}
