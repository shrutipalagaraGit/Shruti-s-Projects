import { useState } from "react";
import "./App.css";

function App() {
  let [data, setData] = useState([]);
  let getDataFromServer = async () => {
    let JSONData = await fetch("http://localhost:2510/xyz", { method: "GET" });
    let JSOData = await JSONData.json();
    console.log(JSOData);
    setData(JSOData);
    console.log("SERVER RESPONSE:", JSONData);
    console.log("IS ARRAY:", Array.isArray(JSONData));
  };
  return (
    <div className="App">
      <button
        type="button"
        onClick={() => {
          getDataFromServer();
        }}
      >
        Get Data
      </button>
      <br></br>
      <div>
        <h2>Hero Names from Server:</h2>
        {data.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </div>
    </div>
  );
}

export default App;
