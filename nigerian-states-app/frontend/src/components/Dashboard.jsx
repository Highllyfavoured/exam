import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Logout user
  function handleLogout() {
    navigate("/login");
  }

  useEffect(() => {
    async function fetchStates() {
      try {
        const response = await fetch("http://127.0.0.1:8000/states", {
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch data from server");
        }

        const data = await response.json();
        console.log("Fetched data:", data);
        setStates(data.states || []);
      } catch (err) {
        console.error("Error fetching states:", err);
        setError("Could not load states. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchStates();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="dashboard">
      <div className="header">
        <h1>States of Nigeria</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      {states.length === 0 ? (
        <p>No states found.</p>
      ) : (
        <div className="grid">
          {states.map((state) => (
            <div key={state.id} className="card">
              <h2>{state.name}</h2>
              <p>
                <strong>Capital:</strong> {state.capital}
              </p>
              <p>
                <strong>Region:</strong> {state.region}
              </p>
              <p>
                <strong>Slogan:</strong> {state.slogan}
              </p>
              <p>
                <strong>Population:</strong> {state.population}
              </p>
              <p>
                <strong>Landmarks:</strong> {state.landmark}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
