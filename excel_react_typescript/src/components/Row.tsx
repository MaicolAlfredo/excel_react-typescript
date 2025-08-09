import React from "react";
import { Cell } from "../components";

interface RowProps {
  numberOfColumns: number;
  rowNumber: number;
}

const Row: React.FC<RowProps> = ({ numberOfColumns, rowNumber }) => {
  const cells = [];

  for (let i = 0; i < numberOfColumns; i++) {
    cells.push(<Cell key={i} />);
  }
  return (
    <tr className="row">
      <th className="row__header">{rowNumber}</th>
      {cells}
    </tr>
  );
};

export default Row;
