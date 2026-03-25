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
          No destinations matched your search.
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
