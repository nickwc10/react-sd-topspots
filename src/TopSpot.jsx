

const TopSpot = ({ spot }) => (
    <div data-testid="topspot">
        <div className="card mb-3">
            <div className="card-body">
                <h4 className="card-title">{spot.name}</h4>
                <p className="card-text">{spot.description}</p>
                <a
                    href={`https://maps.google.com/?q=${spot.location[0]},${spot.location[1]}`}
                    className="btn"
                >
                    View on map
                </a>
            </div>
        </div>
    </div>
);

export default TopSpot;