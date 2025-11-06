import React, { useState, useEffect } from 'react';
import { roomAPI } from '../services/api';

const RoomList = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await roomAPI.getAll();
      setRooms(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading rooms...</div>;

  return (
    <div>
      <h2>Rooms</h2>
      <div className="rooms-grid">
        {rooms.map(room => (
          <div key={room.id} className="room-card">
            <h3>Room {room.room_number}</h3>
            <p>Type: {room.room_type}</p>
            <p>Price: ${room.price_per_night}/night</p>
            <p>Capacity: {room.capacity} guests</p>
            <p>Status: <span className={`status ${room.status}`}>{room.status}</span></p>
            <p>Amenities: {room.amenities}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomList;