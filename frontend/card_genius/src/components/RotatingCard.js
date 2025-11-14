import "./RotatingCard.css";

const RotatingCard = () => {
  return (
    <div className="card-3d-wrapper">
      <div className="dummy-card">
        <div className="card-header">Card Genius</div>

        <div className="card-number">1234 5678 9012 3456</div>

        <div className="card-row">
          <div>
            <div className="card-label">CARD HOLDER</div>
            <div className="card-value">John Doe</div>
          </div>
          <div>
            <div className="card-label">VALID THRU</div>
            <div className="card-value">12/28</div>
          </div>
        </div>

        <div className="card-logo">VISA</div>
      </div>
    </div>
  );
};

export default RotatingCard;
