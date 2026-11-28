
function ReservationList({ reservations, onDelete }) {
  return (
    <section id="reservations" className="list-section">
      <h2>All Reservations</h2>

      {reservations.length === 0 ? (
        <p>No reservations available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>{item.guests}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ReservationList;
