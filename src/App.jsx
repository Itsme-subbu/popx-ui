import { useState } from "react";
import "./App.css";
import AppRouter from "./ReactRouter";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center justify-center my-2 overflow-hidden">
      <AppRouter />
    </div>
  );
}

export default App;
