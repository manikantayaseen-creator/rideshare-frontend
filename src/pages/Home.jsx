import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [rides, setRides] = useState([]);
  const [myRides, setMyRides] = useState([]);

  useEffect(() => {
    fetchRides();
    fetchMyRides();
  }, []);

  const fetchRides = async () => {

    try {

      const res = await API.get("/rides");

      setRides(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchMyRides = async () => {

    try {

      const res = await API.get("/my-rides");

      setMyRides(res.data);

    } catch (err) {
      console.log(err);
    }
  };
const requestRide = async (rideId) => {

  try {

    await API.post(
      "/request-ride",
      {},
      {
        params: {
          ride_id: rideId
        }
      }
    );

    alert("Ride request sent");

  } catch (err) {
    console.log(err);
    alert("Failed to request ride");
  }
};
  return (
    <div style={{ padding: "20px" }}>

      <h1>Available Rides</h1>

      <button
        onClick={() => window.location.href="/create-ride"}
      >
        Create Ride
      </button>

      <hr />
      <button onClick={() => navigate("/profile")}>
       My Profile
      </button>
      {
        rides.map((ride) => (

          <Link
  key={ride.id}
  to={`/ride/${ride.id}`}
  style={{
    textDecoration: "none",
    color: "black"
  }}
>
  <div
    style={{
      border: "1px solid gray",
      padding: "10px",
      marginTop: "10px"
    }}
  >

<Link to="/joined-rides">
  <button style={{ marginLeft: "10px" }}>
    Joined Rides
  </button>
</Link>
            <h3>
              {ride.source} → {ride.destination}
            </h3>

            <p>Seats: {ride.seats}</p>

            <p>Vehicle: {ride.vehicle_type}</p>

            <p>Cost: ₹{ride.cost}</p>

            <p>Gender: {ride.gender_preference}</p>
            {
  ride.seats > 0 ? (

    <button
      onClick={() => requestRide(ride.id)}
    >
      Request Join
    </button>

  ) : (

    <p style={{ color: "red" }}>
      Ride Full
    </p>

  )
}
</div>
</Link>
        ))
      }

      <h1>My Rides</h1>

      {
        myRides.map((ride) => (

          <div
            key={ride.id}
            style={{
              border: "2px solid blue",
              padding: "10px",
              marginBottom: "10px",
            }}
          >

            <h3>
              {ride.source} → {ride.destination}
            </h3>

            <p>Seats: {ride.seats}</p>

            <p>Vehicle: {ride.vehicle_type}</p>

            <p>Cost: ₹{ride.cost}</p>

            <p>Gender: {ride.gender_preference}</p>

            

          </div>
        ))
      }

    </div>
  );
}

export default Home;