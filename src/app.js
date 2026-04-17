import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    message: "Hola dessde Docker + Node",
  });
});

app.get("/saludo", (_req, res) => {
  res.json({
    ok: true,
    message: "Saludo funciona correctamente",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor funcionando en el http:/0.0.0.0:${PORT}`);
});
