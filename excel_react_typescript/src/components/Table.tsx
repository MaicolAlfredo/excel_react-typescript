import React from "react";
import { Row, TableHeader } from "./";

interface TableProps {
  numberOfRows: number;
  numberofColumns: number;
}

const Table: React.FC<TableProps> = ({ numberOfRows, numberofColumns }) => {
  const rows = [];

  for (let i = 0; i < numberOfRows; i++) {
    const rowHeader = i + 1;

    rows.push(
      <Row key={i} numberOfColumns={numberofColumns} rowNumber={rowHeader} />
    );
  }

  return (
    <table className="spreadsheet">
      <TableHeader numberOfColumns={numberofColumns} />
      <tbody>{rows}</tbody>
    </table>
  );
};

export default Table;
