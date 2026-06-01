import { useEffect, useState } from "react";
import API from "../api/axios";

function Profile() {

  const [profile, setProfile] = useState({
    name: "",
    gender: "",
    bio: "",
    profile_picture: "",
    email: "",
    student_id: "",
  });

  const fetchProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.get("/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  useEffect(() => {

    fetchProfile();

  }, []);

  const updateProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      await API.post(
        "/update-profile",
        {},
        {
          params: {
            name: profile.name,
            gender: profile.gender,
            bio: profile.bio,
            profile_picture: profile.profile_picture,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile Updated");

    } catch (err) {

      console.log(err);

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>My Profile</h1>

      <br />

      {
        profile.profile_picture && (
          <img
            src={profile.profile_picture}
            alt="profile"
            width="120"
            height="120"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        )
      }

      <br /><br />

      <input
        placeholder="Name"
        value={profile.name}
        onChange={(e) =>
          setProfile({
            ...profile,
            name: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        placeholder="Gender"
        value={profile.gender}
        onChange={(e) =>
          setProfile({
            ...profile,
            gender: e.target.value,
          })
        }
      />

      <br /><br />

      <textarea
        placeholder="Bio"
        value={profile.bio}
        onChange={(e) =>
          setProfile({
            ...profile,
            bio: e.target.value,
          })
        }
      />

      <br /><br />

      <input
        placeholder="Profile Picture URL"
        value={profile.profile_picture}
        onChange={(e) =>
          setProfile({
            ...profile,
            profile_picture: e.target.value,
          })
        }
      />

      <br /><br />

      <p>Email: {profile.email}</p>

      <p>Student ID: {profile.student_id}</p>

      <br />

      <button onClick={updateProfile}>
        Save Profile
      </button>

    </div>
  );
}

export default Profile;