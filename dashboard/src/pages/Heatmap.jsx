import React, { useContext, useState } from "react";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";

function Heatmap() {
  const [pageUrl, setPageUrl] = useState("");
  const [clicks, setClicks] = useState([]);
  const { serverUrl } = useContext(authDataContext);

  const handleSearch = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/event/heatmap", {
        params: { pageUrl },
      });

      setClicks(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Heatmap</h3>

      <input
        className="tabInput"
        type="text"
        placeholder="page url"
        value={pageUrl}
        onChange={(e) => setPageUrl(e.target.value)}
      />

      <button className="tabBtn" onClick={handleSearch}>
        Search
      </button>

      <h4>Total Clicks Found: {clicks.length}</h4>

      <div className="heatBox">
        {clicks.map((click) => (
          <div
            className="dot"
            key={click._id}
            style={{
              left: `${Math.min(click.x, 980)}px`,
              top: `${Math.min(click.y, 480)}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Heatmap;
