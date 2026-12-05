import React, { useState } from 'react';

function MySecondComponent() {
    const [name, setName] = useState("Guest");
    const [quantity, setQuantity] = useState(0);
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");
    const [shipping, setShipping] = useState("Standard");
    
    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleQuantityChange(event) {
        setQuantity(event.target.value);
    }

    function handleCommentChange(event) {
        setComment(event.target.value);
    }

    function handlePaymentChange(event) {
        setPayment(event.target.value);
    }

    function handleShippingChange(event) {
        setShipping(event.target.value);
    }

    return (
        <div>
            <input type="text" value={name} onChange={handleNameChange} />
            <p>Name: {name}</p>

            <input type="number" value={quantity} onChange={handleQuantityChange} />
            <p>Quantity: {quantity}</p>

            <textarea type="text" value={comment} placeholder="Enter your comment here..." onChange={handleCommentChange} />
            <p>Comment: {comment}</p>

            <select value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="Credit">Credit card</option>
                <option value="Debit">Debit card</option>
                <option value="Cash">Cash</option>
            </select>
            <p>Payment: {payment}</p>

            <label>
                <input type="radio" value="Standard" checked={shipping === "Standard"} onChange={handleShippingChange} />
                Standard
            </label>
            <label>
                <input type="radio" value="Express" checked={shipping === "Express"} onChange={handleShippingChange} />
                Express
            </label>
            <p>Shipping: {shipping}</p>
        </div>
    );
}

export default MySecondComponent;
