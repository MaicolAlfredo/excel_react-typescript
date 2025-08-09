import React from "react";
import { Table } from "./components";
import "./App.css";

function App() {
  const numRow = 10;
  const numCols = 5;

  return (
    <>
      <h1>Simple Excel Clone</h1>
      <img
        className="App-logo"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Microsoft_Excel_2013-2019_logo.svg/2170px-Microsoft_Excel_2013-2019_logo.svg.png"
        alt="excel-logo"
      />
      <Table numberOfRows={numRow} numberofColumns={numCols} />
    </>
  );
}

export default App;
