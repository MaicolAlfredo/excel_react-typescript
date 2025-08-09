import React from "react";

interface TableHeaderProps {
  numberOfColumns: number;
}

const TableHeader: React.FC<TableHeaderProps> = ({ numberOfColumns }) => {
  const headerCells = [];

  headerCells.push(
    <th key="corner" className="spreadsheet__corner-header"></th>
  );

  for (let i = 0; i < numberOfColumns; i++) {
    const columnHeader = String.fromCharCode("A".charCodeAt(0) + i);

    headerCells.push(
      <th key={i} className="spreadsheet__column-header">
        {columnHeader}
      </th>
    );
  }

  return (
    <thead>
      <tr className="spreadsheet__header-row">{headerCells}</tr>
    </thead>
  );
};

export default TableHeader;
