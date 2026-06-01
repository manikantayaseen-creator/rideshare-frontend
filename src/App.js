import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import CreateRide from "./pages/CreateRide";
import Profile from "./pages/Profile";
import Requests from "./pages/Requests";
import Chat from "./pages/Chat";
import RideDetails from "./pages/RideDetails";
import JoinedRides from "./pages/JoinedRides";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/create-ride" element={<CreateRide />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/chat/:rideId" element={<Chat />} />
          <Route path="/joined-rides" element={<JoinedRides />} />
          <Route path="/ride/:id" element={<RideDetails />} />
        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
