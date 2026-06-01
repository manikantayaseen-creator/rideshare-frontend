import { useEffect, useState } from "react";
import API from "../api/axios";

function Requests() {

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {

    try {

      const res = await API.get("/ride-requests");

      setRequests(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const acceptRequest = async (id) => {

    try {

      await API.post(
        "/accept-request",
        {},
        {
          params: {
            request_id: id
          }
        }
      );

      alert("Request accepted");

      fetchRequests();

    } catch (err) {
      console.log(err);
    }
  };

  const rejectRequest = async (id) => {

    try {

      await API.post(
        "/reject-request",
        {},
        {
          params: {
            request_id: id
          }
        }
      );

      alert("Request rejected");

      fetchRequests();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Ride Requests</h1>

      {
        requests.map((req) => (

          <div
            key={req.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >

            <p>Request ID: {req.id}</p>

            <p>Status: {req.status}</p>

            {
  req.status === "accepted" && (

    <button
      onClick={() =>
        window.location.href=`/chat/${req.ride_id}`
      }
    >
      Open Chat
    </button>

  )
}

            <button
              onClick={() => acceptRequest(req.id)}
            >
              Accept
            </button>

            <button
              onClick={() => rejectRequest(req.id)}
            >
              Reject
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default Requests;