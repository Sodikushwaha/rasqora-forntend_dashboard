import { useEffect, useState } from "react";
import { API_URL } from "../Data/ApiPath";

const UserProfile = () => {
  const [profile, setProfile] = useState({ username: "", email: "" });
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const token = localStorage.getItem("loginToken");
        if (!token) {
          throw new Error("Please login again to view your profile.");
        }

        const response = await fetch(`${API_URL}/vendors/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        if (active) {
          setProfile({
            username: data.vendor.username || "",
            email: data.vendor.email || "",
          });
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Failed to load profile");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSavingProfile(true);

    try {
      const token = localStorage.getItem("loginToken");
      const response = await fetch(`${API_URL}/vendors/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      setProfile({
        username: data.vendor.username,
        email: data.vendor.email,
      });
      setMessage(data.message || "Profile updated successfully");
    } catch (saveError) {
      setError(saveError.message || "Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setChangingPassword(true);

    try {
      const token = localStorage.getItem("loginToken");
      const response = await fetch(`${API_URL}/vendors/profile/password`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage(data.message || "Password changed successfully");
    } catch (passwordError) {
      setError(passwordError.message || "Failed to change password");
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return <p className="profileStatus">Loading profile...</p>;
  }

  return (
    <section className="profileSection">
      <h2>My Profile</h2>
      {error && <p className="profileMessage profileError" role="alert">{error}</p>}
      {message && <p className="profileMessage profileSuccess" role="status">{message}</p>}

      <form className="profileCard" onSubmit={handleProfileSubmit}>
        <h3>Personal details</h3>
        <label htmlFor="profile-username">Name</label>
        <input
          id="profile-username"
          type="text"
          value={profile.username}
          onChange={(event) =>
            setProfile((current) => ({ ...current, username: event.target.value }))
          }
          autoComplete="name"
          required
        />

        <label htmlFor="profile-email">Email</label>
        <input
          id="profile-email"
          type="email"
          value={profile.email}
          onChange={(event) =>
            setProfile((current) => ({ ...current, email: event.target.value }))
          }
          autoComplete="email"
          required
        />

        <button type="submit" disabled={savingProfile}>
          {savingProfile ? "Saving..." : "Save details"}
        </button>
      </form>

      <form className="profileCard" onSubmit={handlePasswordSubmit}>
        <h3>Change password</h3>
        <label htmlFor="current-password">Current password</label>
        <input
          id="current-password"
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        <label htmlFor="new-password">New password</label>
        <input
          id="new-password"
          type="password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          autoComplete="new-password"
          minLength={8}
          required
        />

        <label htmlFor="confirm-password">Confirm new password</label>
        <input
          id="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
          minLength={8}
          required
        />

        <button type="submit" disabled={changingPassword}>
          {changingPassword ? "Changing..." : "Change password"}
        </button>
      </form>
    </section>
  );
};

export default UserProfile;
