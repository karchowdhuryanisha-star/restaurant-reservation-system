
function TableLayout({ tables }) {
  return (
    <section id="tables" className="table-section">
      <h2>Restaurant Table Layout</h2>

      <div className="table-container">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`restaurant-table ${
              table.isAvailable ? "available" : "occupied"
            }`}
          >
            <h3>Table {table.id}</h3>
            <p>Capacity: {table.capacity}</p>
            <p>
              {table.isAvailable ? "Available" : "Occupied"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TableLayout;
