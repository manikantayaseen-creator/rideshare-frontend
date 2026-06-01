import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function JoinedRides() {

  const [rides, setRides] = useState([]);

  useEffect(() => {

    fetchJoinedRides();

  }, []);

  const fetchJoinedRides = async () => {

    try {

      const res = await API.get("/joined-rides");

      setRides(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Joined Rides</h1>

      {
        rides.map((ride) => (

          <div
            key={ride.id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginTop: "10px"
            }}
          >

            <h2>
              {ride.source} → {ride.destination}
            </h2>

            <p>Seats: {ride.seats}</p>

            <p>Vehicle: {ride.vehicle_type}</p>

            <p>Cost: ₹{ride.cost}</p>

            <Link to={`/chat/${ride.id}`}>
              <button>
                Open Chat
              </button>
            </Link>

          </div>

        ))
      }

    </div>
  );
}

export default JoinedRides;