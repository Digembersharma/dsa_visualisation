import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ArrayBar from "./components/ArrayBar.jsx";
import BinarySearchVisualization from "./components/BinearySearchVisualization.jsx";

function App() {
  const [selectedAlg, setSelectedAlgo] = useState("none");
  const [array, setArray] = useState([80, 70, 60, 50, 40, 30]);

  async function BubbleSort(freshArray) {
    let temp = [...freshArray];
    for (let i = 0; i < temp.length - 1; i++) {
      for (let j = 0; j < temp.length - i - 1; j++) {
        if (temp[j] > temp[j + 1]) {
          let s = temp[j];
          temp[j] = temp[j + 1];
          temp[j + 1] = s;
          await new Promise((x) => setTimeout(x, 500));
          setArray([...temp]);
        }
      }
    }
  }

  function call_algo(algo) {
    setSelectedAlgo(algo);
    if (algo === "Bubble Sort") {
      const freshArray = [80, 70, 60, 50, 40, 30];
      setArray(freshArray);
      BubbleSort(freshArray);
    }
  }

  return (
    <div>
      <Navbar onSelect={call_algo} />
      {selectedAlg === "Bubble Sort" && <ArrayBar arr={array} />}
      {selectedAlg === "Binary Search" && <BinarySearchVisualization />}
    </div>
  );
}

export default App;