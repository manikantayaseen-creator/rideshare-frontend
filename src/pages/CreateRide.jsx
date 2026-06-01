import { useState } from "react";
import API from "../api/axios";

function CreateRide() {

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState(1);

  const [vehicleType, setVehicleType] = useState("");
  const [genderPreference, setGenderPreference] = useState("");

  const [cost, setCost] = useState("");

  const createRide = async () => {

    try {

      await API.post(
        "/create-ride",
        {},
        {
          params: {
            source,
            destination,
            time,
            seats,
            vehicle_type: vehicleType,
            gender_preference: genderPreference,
            cost,
            is_name_visible: true,
          },
        }
      );

      alert("Ride created successfully");

      window.location.href = "/home";

    } catch (err) {
      console.log(err);
      alert("Failed to create ride");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Create Ride</h1>

      <input
        placeholder="Source"
        onChange={(e) => setSource(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Destination"
        onChange={(e) => setDestination(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Time"
        onChange={(e) => setTime(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Seats"
        onChange={(e) => setSeats(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Vehicle Type"
        onChange={(e) => setVehicleType(e.target.value)}
      />

      <br /><br />

      <select
        onChange={(e) => setGenderPreference(e.target.value)}
      >
        <option>Select Gender Preference</option>

        <option value="male">Male</option>

        <option value="female">Female</option>

        <option value="any">Any</option>

      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Cost"
        onChange={(e) => setCost(e.target.value)}
      />

      <br /><br />

      <button onClick={createRide}>
        Create Ride
      </button>

    </div>
  );
}

export default CreateRide;