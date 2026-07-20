const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bienvenido al backend con Node.js y Express");
});

app.get("/saludo", (req, res) => {
  res.json({
    mensaje: "Bienvenido al backend con Node.js y Express",
  });
});

app.get("/productos", (req, res) => {
  res.json([
    { id: 1, nombre: "Teclado mecánico" },
    { id: 2, nombre: "Mouse inalámbrico" },
    { id: 3, nombre: "Monitor 24 pulgadas" },
  ]);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
