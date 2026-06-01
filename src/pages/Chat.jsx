import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useParams } from "react-router-dom";
import API from "../api/axios";

const socket = io("https://student-rideshare-1.onrender.com");

function Chat() {

  const { rideId } = useParams();

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [allowed, setAllowed] = useState(null);

  // LOAD OLD MESSAGES
  const fetchMessages = async () => {

    try {

      const res = await API.get(
        "/chat-history",
        {
          params: {
            ride_id: rideId
          }
        }
      );

      setMessages(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  // CHECK ACCESS
  const checkAccess = async () => {

    try {

      const res = await API.get(
        "/chat-access",
        {
          params: {
            ride_id: rideId
          }
        }
      );

      if (res.data.allowed) {

        setAllowed(true);

        fetchMessages();

        socket.emit("join_room", rideId);

      } else {

        setAllowed(false);

      }

    } catch (err) {

      console.log(err);

      setAllowed(false);

    }
  };

  // INITIAL LOAD
  useEffect(() => {

    checkAccess();

      // eslint-disable-next-line

    socket.on("receive_message", (data) => {

      setMessages((prev) => [...prev, data]);

    });

    return () => {
      socket.off("receive_message");
    };

  }, []);

  // SEND MESSAGE
  const sendMessage = async () => {

    if (!message.trim()) return;

    const data = {
      room: rideId,
      ride_id: rideId,
      message,
    };

    // realtime socket
    socket.emit("send_message", data);

    // save in DB
    try {

      await API.post(
        "/save-message",
        {},
        {
          params: {
            ride_id: rideId,
            message: message
          }
        }
      );

    } catch (err) {

      console.log(err);

    }

    setMessage("");
  };

  // LOADING
  if (allowed === null) {
    return <h1>Loading...</h1>;
  }

  // BLOCKED
  if (allowed === false) {
    return <h1>Access Denied</h1>;
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Ride Chat</h1>

      <div
        style={{
          border: "1px solid gray",
          height: "300px",
          overflowY: "scroll",
          padding: "10px",
          marginBottom: "10px"
        }}
      >

        {
          messages.map((msg, index) => (

            <p key={index}>
              {msg.message}
            </p>

          ))
        }

      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message"
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>
  );
}

export default Chat;