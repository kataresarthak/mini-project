import { useState } from "react";
import "./App.css";
import Info from "../data";
import Fruits from "./components/Fruits";

function App() {
  const [data, setData] = useState(Info);

  function handleDelete(id) {
    setData((prevData) => prevData.filter((item) => item.id !== id));
  }

  return (
    <>
      <Fruits data={data} onDelete={handleDelete} />
    </>
  );
}

export default App;
