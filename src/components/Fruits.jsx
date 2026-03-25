import Cardex from "./Card";

function Fruits({ data, onDelete }) {
  return (
    <main className="app-shell">
      <section className="hero-panel">
        <h2 className="travel-heading">Discover Your Next Destination</h2>
        <p className="hero-subtitle">
          Explore curated travel spots with rich visuals and quick actions.
        </p>
      </section>

      {data.length === 0 ? (
        <section className="empty-state">
          <p className="empty-title">No destinations left.</p>
          <button
            type="button"
            className="refresh-btn"
            onClick={() => window.location.reload()}
          >
            Refresh Page
          </button>
        </section>
      ) : (
        <section className="cards-grid">
          {data.map(function (item) {
            return <Cardex key={item.id} {...item} onDelete={onDelete} />;
          })}
        </section>
      )}
    </main>
  );
}

export default Fruits;
