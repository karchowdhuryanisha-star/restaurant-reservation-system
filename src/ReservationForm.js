
import { useState } from "react";

function ReservationForm({ onAddReservation }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: 1
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill all fields!");
      return;
    }

    onAddReservation(formData);

    alert("Reservation successful!");

    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: 1
    });
  }

  return (
    <section id="reservation" className="form-section">
      <h2>Make a Reservation</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Customer Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Reservation Date</label>
        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
        />

        <label>Reservation Time</label>
        <input
          name="time"
          type="time"
          value={formData.time}
          onChange={handleChange}
        />

        <label>Number of Guests</label>
        <input
          name="guests"
          type="number"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
        />

        <button type="submit">
          Reserve Table
        </button>
      </form>
    </section>
  );
}

export default ReservationForm;
