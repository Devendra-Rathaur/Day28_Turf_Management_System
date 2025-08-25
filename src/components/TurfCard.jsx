
export default function TurfCard({ turf, onAddToCart }) {
  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{turf.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{turf.location}</h6>
        <p className="card-text">{turf.description}</p>
        <p><b>₹{turf.price}</b></p>
        {onAddToCart && (
          <button className="btn btn-primary" onClick={() => onAddToCart(turf)}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
