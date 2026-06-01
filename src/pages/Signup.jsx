import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [studentId, setStudentId] = useState("");
  const [campusId, setCampusId] = useState("");

  const handleSignup = async () => {

    try {

      await API.post(
        "/signup",
        {},
        {
          params: {
            name: name,
            email: email,
            password: password,
            gender: gender,
            student_id: studentId,
            campus_id: campusId,
          },
        }
      );

      alert("Signup Successful");

      navigate("/login");

    } catch (err) {

      console.log(err);

      alert("Signup Failed");

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Signup</h1>

      <br />

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Gender"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Campus ID"
        value={campusId}
        onChange={(e) => setCampusId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSignup}>
        Signup
      </button>

    </div>
  );
}

export default Signup;