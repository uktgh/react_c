import './Card.css';

function Card() {
    return (
        <div className="card">
            <img className="card-image" src="https://via.placeholder.com/150" alt="card image" />
            <h2 className="card-title">Card title</h2>
            <p className="card-content">lorem ipsum dolor sit amet.</p>
        </div>
    );
}

export default Card;