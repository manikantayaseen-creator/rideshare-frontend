import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";

function RideDetails() {

  const { id } = useParams();

  const [ride, setRide] = useState(null);

  useEffect(() => {

    fetchRide();

    // eslint-disable-next-line

  }, []);

  const fetchRide = async () => {

    try {

        const res = await API.get(`/${id}`);

      setRide(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  if (!ride) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Ride Details</h1>

      <div
        style={{
          border: "1px solid gray",
          padding: "20px",
          marginTop: "20px"
        }}
      >

        <h2>
          {ride.source} → {ride.destination}
        </h2>

        <p>
          <b>Seats:</b> {ride.seats}
        </p>

        <p>
          <b>Vehicle:</b> {ride.vehicle_type}
        </p>

        <p>
          <b>Cost:</b> ₹{ride.cost}
        </p>

        <p>
          <b>Gender:</b> {ride.gender_preference}
        </p>

        <p>
          <b>Time:</b> {ride.time}
        </p>

        <br />

        <Link to={`/chat/${ride.id}`}>
          <button>
            Open Chat
          </button>
        </Link>

      </div>

    </div>
  );
}

export default RideDetails;