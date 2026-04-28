import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    source: '',
    destination: '',
    date: '',
    seats: 1
  });

  const [isSaved, setIsSaved] = useState(false);

 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "seats" ? Number(value) : value
    }));
    setIsSaved(false); // Reset the success message if user types again
  };
const handleSubmit = (e) => {
  e.preventDefault();

  try {
    // Get existing bookings
    const existingBookings =
      JSON.parse(localStorage.getItem('bookings')) || [];

    // Add new booking
    const updatedBookings = [...existingBookings, formData];

    // Save to localStorage
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));

    console.log("Saved Data:", updatedBookings); // 🔍 debug

    setIsSaved(true);

    // Clear form
    setFormData({
      name: '',
      source: '',
      destination: '',
      date: '',
      seats: 1
    });

    setTimeout(() => setIsSaved(false), 3000);

  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};
  return (
    <div className="app-container">
      <div className="booking-card">
        <h1 className="title">Book Your Journey</h1>
        <p className="subtitle">Fast, secure, and reliable bus booking</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name"
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              className="form-control"
              placeholder="Enter your full name"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="source">From (Source)</label>
              <input 
                type="text"  
                id="source"
                name="source" 
                value={formData.source} 
                onChange={handleChange} 
                className="form-control"
                placeholder="e.g., New York"
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="destination">To (Destination)</label>
              <input 
                type="text" 
                id="destination"
                name="destination" 
                value={formData.destination} 
                onChange={handleChange} 
                className="form-control"
                placeholder="e.g., Boston"
                required 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Journey Date</label>
              <input 
                type="date" 
                id="date"
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                className="form-control"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="seats">Number of Seats</label>
              <input 
                type="number" 
                id="seats"
                name="seats" 
                value={formData.seats} 
                onChange={handleChange} 
                className="form-control"
                min="1"
                max="10"
                required 
              />
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Confirm Booking
          </button>
        </form>

        {isSaved && (
          <div className="success-message">
            Your booking details have been securely saved!
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
