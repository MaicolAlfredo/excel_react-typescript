# Excel con React + TypeScript

## **las carpetas generales que hay que crear y que todo proyecto react tiene o hace, conosco uno que es "component", otro es "hooks" pero de ahi no se que mas**

Claro, es muy útil tener una estructura de carpetas bien definida para mantener tu proyecto organizado, especialmente a medida que crece. No hay una única estructura "correcta" para todos los proyectos de React, pero hay convenciones comunes que funcionan bien.

Aquí te presento una estructura de carpetas típica para un proyecto de React con TypeScript, incluyendo las que mencionaste y algunas otras comunes:

```
src/
    ├── assets/        # Archivos estáticos como imágenes, fuentes, etc.
    ├── components/    # Componentes reutilizables de la UI
    ├── hooks/         # Hooks personalizados de React
    ├── types/         # Definiciones de tipos de TypeScript (interfaces, tipos)
    ├── utils/         # Funciones de utilidad, helpers, lógica de negocio no relacionada con la UI
    ├── context/       # Contextos de React para manejo de estado global (si es necesario)
```

**Recomendaciones adicionales:**

Usar archivos `index.ts`: Dentro de carpetas como `components`, `hooks`, `context`, puedes tener un archivo `index.ts` que exporte todo lo relevante de esa carpeta. Esto facilita las importaciones (ej: `import { Table, Row } from './components';`).

---

**interezante esto: Usar archivos index.ts:**

Es una convención muy común en proyectos de JavaScript y TypeScript que mejora significativamente la legibilidad y la organización de las importaciones.

¿Cómo funciona?

Básicamente, en una carpeta como components, tendrías varios archivos de componentes:

```
components/
├── Table.tsx
├── Row.tsx
├── Cell.tsx
└── index.ts
```

Dentro del archivo index.ts de esa carpeta, simplemente reexportas los componentes que quieres que estén disponibles desde fuera de la carpeta:

```js
// components/index.ts
export { Table } from "./Table";
export { Row } from "./Row";
export { Cell } from "./Cell";
// ...otros componentes que quieras exportar
```

Luego, en cualquier otro archivo de tu proyecto, en lugar de importar cada componente individualmente desde su archivo específico:

```js
// src/App.tsx (sin index.ts)
import { Table } from "./components/Table";
import { Row } from "./components/Row";
import { Cell } from "./components/Cell";
```

Puedes hacer una importación más limpia y agrupada desde la carpeta components:

```js
// src/App.tsx (usando index.ts)
import { Table, Row, Cell } from "./components";
```

Es una práctica muy recomendable para mantener tu código organizado y fácil de manejar a medida que tu proyecto crece.

# Dibujar la Tabla

Ya tenemos parte de las carpetas creadas, ahora hay que crear los archivos para dibujar la tabla. Creamos el archivo `Cell.tsx` Este será el más simple inicialmente. Solo necesitará renderizar un `<td>` que represente una celda.

1.  src/components/Cell.tsx:

```js
// src/components/Cell.tsx
import React from "react";

// Definimos los tipos para las props del componente Cell
interface CellProps {
  // Dejamos la interfaz, aunque no tengamos props aún
}

// Creamos una variable de tipo React.FC para Cell
const Cell: React.FC<CellProps> = () => {
  /* Cell: React.FC<CellProps> es un tipo genérico proporcionado por React para componentes funcionales con props tipadas. La <CellProps> le indica a TypeScript que este componente espera las props definidas en la interfaz CellProps. Por ahora, es una función simple que no recibe argumentos (props). */
  // retornamos un <td> vacío con la clase "cell".
  return <td className="cell">{/* Contenido de la celda */}</td>;
};

export default Cell;
```

Exportamos el componente Cell en index.ts.

```js
// src/components/index.ts
export { default as Cell } from "./Cell";
```

2. los estilos en src/index.css:

```css
/* Estilos BEM para la celda (Block: cell) */
/* Aplicados al <td> */
.cell {
  width: 50px; /* Puedes ajustar el tamaño */
  height: 25px; /* Puedes ajustar el tamaño */
  border: 1px solid #ccc;
  box-sizing: border-box; /* Importante para que el borde no aumente el tamaño */
  overflow: hidden;
  padding: 0 4px;
  /* Aquí puedes añadir estilos para el texto, fondo, etc. */
}
```

---

Vamos a implementar el componente `Row.tsx`.Este componente se encargará de tomar un número y renderizar esa cantidad de componentes Cell uno al lado del otro para formar una fila de la hoja de cálculo.

```js
import React from "react";
import { Cell } from "../components"; // Importa el componente Cell que representa cada celda individual

// Define las propiedades (props) que el componente Row espera recibir.
// En TypeScript, usamos 'interface' para describir la forma de un objeto de props.
interface RowProps {
  numberOfColumns: number; // Número total de celdas que debe tener esta fila.
  rowNumber: number; // El número de la fila (ej: 1 para la primera fila).
}

// Define el componente funcional llamado Row.
// React.FC es un tipo de TypeScript para componentes funcionales, y <RowProps>
// especifica el tipo de las props que este componente acepta.
const Row: React.FC<RowProps> = ({ numberOfColumns, rowNumber }) => {
  // Inicializa un array vacío que almacenará los elementos JSX del componente Cell.
  const cells = [];

  // Bucle para crear el número especificado de componentes Cell.
  // Se ejecuta 'numberOfColumns' veces.
  for (let i = 0; i < numberOfColumns; i++) {
    // Crea una instancia del componente Cell por cada iteración del bucle.
    // 'key={i}' es esencial para que React identifique cada elemento en la lista
    // de manera eficiente al renderizarla. Usar el índice del bucle es común
    // cuando la lista es estática o no cambia de orden.
    cells.push(<Cell key={i} />);
  }

  // Esto es lo que el componente Row renderizará en la interfaz de usuario.
  return (
    // Renderiza una etiqueta HTML <tr> (fila de tabla).
    // 'className="row"' le asigna una clase CSS para estilizarla.
    <tr className="row">
      {/* Renderiza una celda de encabezado (<th>) para mostrar el número de fila. */}
      {/* 'className="row__header"' le asigna una clase CSS. */}
      <th className="row__header">{rowNumber}</th>
      {/* Renderiza todos los componentes Cell que se crearon en el bucle 'cells.push(<Cell ... />)'. */}
      {/* React automáticamente renderizará cada elemento JSX en el array 'cells'. */}
      {cells}
    </tr>
  );
};

// Exporta el componente Row para que pueda ser importado y utilizado en otros archivos.

export default Row;

```

```css
/* Estilos BEM para el encabezado de fila (Element: row__header) */
.row__header {
  font-weight: bold; /* Texto en negrita para el encabezado */
  background-color: #f2f2f2; /* Fondo gris claro */
  text-align: center; /* Centrar el texto horizontalmente */
  vertical-align: middle; /* Centrar el texto verticalmente */
  width: 30px; /* Ancho fijo para el encabezado de fila */
  border: 1px solid #ccc; /* Borde similar al de las celdas */
  box-sizing: border-box;
  padding: 0 4px;
}
```

---

**Crear TableHeader.tsx (opcional pero recomendado): Renderizará un `<tr>` dentro del `<thead>` y contendrá `<th>` para los encabezados de columna.**

- Crear el archivo TableHeader.tsx en src/components:

Este componente recibirá el número de columnas de datos para renderizar los encabezados de columna correspondientes (1, 2, 3...). También deberá tener un espacio para el encabezado de fila vacío en la primera columna.

```js
import React from "react"; // Importa la librería principal de React.

// Define las propiedades (props) que el componente TableHeader espera recibir.
interface TableHeaderProps {
  numberOfColumns: number; // El número total de columnas en la tabla.
}

// Define el componente funcional llamado TableHeader.
// React.FC es un tipo de TypeScript para componentes funcionales, y <TableHeaderProps>
// especifica el tipo de las props que este componente acepta.
// NOTA: Parece haber un pequeño error en el nombre de la constante,
// debería ser 'TableHeader' en lugar de 'TableHeaderProps' para coincidir
// con la exportación por defecto. Voy a corregir eso en los comentarios y
// en el código si me pides que lo escriba. Por ahora, sigo la convención del código original.
const TableHeaderProps: React.FC<TableHeaderProps> = ({ numberOfColumns }) => {
  // Inicializa un array vacío que almacenará los elementos JSX para los encabezados de columna (<th>).
  const headerCells = [];

  // Agrega la celda de la esquina superior izquierda (usualmente vacía en hojas de cálculo).
  // Tiene una key única "corner" y una clase CSS para estilizarla.
  headerCells.push(
    <th key="corner" className="spreadsheet__corner-header"></th>
  );

  // Bucle para crear los encabezados de columna con letras (A, B, C, ...).
  // Se ejecuta 'numberOfColumns' veces.
  for (let i = 0; i < numberOfColumns; i++) {
    // Calcula la letra del encabezado de columna.
    // "A".charCodeAt(0) obtiene el código ASCII de la letra 'A'.
    // Se le suma el índice 'i' para obtener el código ASCII de la siguiente letra (A+0=A, A+1=B, etc.).
    // String.fromCharCode() convierte el código ASCII de vuelta a un carácter (la letra).
    const columnHeader = String.fromCharCode("A".charCodeAt(0) + i);

    // Crea un elemento de encabezado de tabla (<th>) para cada columna.
    headerCells.push(
      // Asigna una key única basada en el índice 'i' (importante para listas en React).
      // Asigna una clase CSS para estilizar el encabezado de columna.
      <th key={i} className="spreadsheet__column-header">
        {columnHeader} {/* Muestra la letra calculada (A, B, C, ...) como contenido del encabezado */}
      </th>
    );
  }

  // Esto es lo que el componente TableHeader renderizará.
  return (
    // Renderiza una etiqueta <thead>, que agrupa las filas de encabezado de una tabla HTML.
    <thead>
      {/* Renderiza una etiqueta <tr> (fila de tabla) dentro del thead. */}
      {/* 'className="spreadsheet__header-row"' le asigna una clase CSS. */}
      <tr className="spreadsheet__header-row">
        {/* Renderiza todos los elementos <th> que se crearon en el array headerCells. */}
        {headerCells}
      </tr>
    </thead>
  );
};

// Exporta el componente TableHeader para que pueda ser importado y utilizado en otros archivos.
// NOTA: Aquí hay una discrepancia entre el nombre de la constante (TableHeaderProps)
// y el nombre de la exportación (TableHeaderProps). Si quieres que se importe
// como 'TableHeader', la constante debería llamarse 'TableHeader'.
// Sin embargo, sigo la exportación original del código.
export default TableHeaderProps;

```

**Añadir la exportación a src/components/index.ts:**
```js
// src/components/index.ts
export { default as Cell } from './Cell';
export { default as Row } from './Row';
export { default as TableHeader } from './TableHeader'; // Añadimos la exportación de TableHeader
// Ahora puedes importar { Cell, Row, TableHeader } desde './components'

```
**Los estilos**

```css
/* src/index.css */

/* ... estilos existentes para .cell, .row, table, th, td ... */

/* Estilos BEM para la tabla principal (Block: spreadsheet) - Opcional, podemos aplicarlos al elemento <table> */
.spreadsheet {
  border-collapse: collapse;
  /* width: 100%; O define un ancho fijo */
}

/* Estilos BEM para la fila de encabezados (Element: spreadsheet__header-row) */
.spreadsheet__header-row {
  /* Posiblemente no necesite estilos específicos si el <thead> o <tr> base ya tienen lo necesario */
}

/* Estilos BEM para el encabezado de esquina (Element: spreadsheet__corner-header) */
.spreadsheet__corner-header {
  /* Estos estilos son similares a row__header, pero aseguran consistencia en la esquina */
  font-weight: bold;
  background-color: #f2f2f2;
  text-align: center;
  vertical-align: middle;
  width: 30px; /* Debe coincidir con el ancho del row__header */
  border: 1px solid #ccc;
  box-sizing: border-box;
  padding: 0 4px;
}

/* Estilos BEM para los encabezados de columna (Element: spreadsheet__column-header) */
.spreadsheet__column-header {
  font-weight: bold;
  background-color: #f2f2f2;
  text-align: center;
  vertical-align: middle;
  /* El ancho puede ser auto o definido para coincidir con las celdas de datos */
  width: 50px; /* Coincide con el ancho de .cell */
  border: 1px solid #ccc;
  box-sizing: border-box;
  padding: 0 4px;
}

/* ... otros estilos BEM ... */

```
---
## **Es el momento de ensamblar todo en el componente Table.

 Este componente será el contenedor principal que renderizará el `<table>`, el `<thead>` (usando TableHeader) y el `<tbody>` (con múltiples componentes Row).**

* Crear el archivo Table.tsx en src/components:
```js
// src/components/Table.tsx
import React from "react"; // Importa la librería principal de React.
// Importa los componentes Row (para cada fila) y TableHeader (para el encabezado de las columnas)
// desde el mismo directorio (indicado por "./").
import { Row, TableHeader } from "./";

// Define las propiedades (props) que el componente Table espera recibir.
interface TableProps {
  numberOfRows: number; // El número total de filas que debe tener la tabla.
  numberofColumns: number; // El número total de columnas que debe tener la tabla.
}

// Define el componente funcional llamado Table.
// React.FC es un tipo de TypeScript para componentes funcionales, y <TableProps>
// especifica el tipo de las props que este componente acepta.
const Table: React.FC<TableProps> = ({ numberOfRows, numberofColumns }) => {
  // Inicializa un array vacío que almacenará los elementos JSX del componente Row.
  const rows = [];

  // Bucle para crear el número especificado de componentes Row (filas).
  // Se ejecuta 'numberOfRows' veces.
  for (let i = 0; i < numberOfRows; i++) {
    // Calcula el número de encabezado para la fila actual (empezando en 1).
    const rowHeader = i + 1;

    // Crea una instancia del componente Row por cada iteración del bucle.
    rows.push(
      // Asigna una key única basada en el índice 'i' (importante para listas en React).
      // Pasa el número de columnas ('numberofColumns') a cada Row.
      // Pasa el número de fila calculado ('rowHeader') a cada Row.
      <Row key={i} numberOfColumns={numberofColumns} rowNumber={rowHeader} />
    );
  }

  // Esto es lo que el componente Table renderizará en la interfaz de usuario.
  return (
    // Renderiza una etiqueta HTML <table>, que es el contenedor principal de la tabla.
    // 'className="spreadsheet"' le asigna una clase CSS para estilizarla.
    <table className="spreadsheet">
      {/* Renderiza el componente TableHeader para mostrar los encabezados de columna (A, B, C...). */}
      {/* Le pasa el número total de columnas ('numberofColumns'). */}
      <TableHeader numberOfColumns={numberofColumns} />
      {/* Renderiza una etiqueta <tbody>, que agrupa las filas del cuerpo de la tabla. */}
      <tbody>
        {/* Renderiza todos los componentes Row que se crearon en el array 'rows'. */}
        {/* React automáticamente renderizará cada elemento JSX en el array 'rows'. */}
        {rows}
      </tbody>
    </table>
  );
};

// Exporta el componente Table para que pueda ser importado y utilizado en otros archivos.
export default Table;


```

**Añadir la exportación a src/components/index.ts:**
```js
// src/components/index.ts
export { default as Cell } from './Cell';
export { default as Row } from './Row';
export { default as TableHeader } from './TableHeader';
export { default as Table } from './Table'; // Añadimos la exportación de Table
// Ahora puedes importar { Cell, Row, TableHeader, Table } desde './components'

```