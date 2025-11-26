const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [
  { id: 1, nombre: "juanito", email: "juanito043@gmail.com" },
  { id: 2, nombre: "Jhon", email: "jhonzi882@gmail.com" },
];

// Obtener todos los usuarios
app.get("/api/v1/usuarios", (req, res) => {
  res.status(200).json({
    message: "Lista de usuarios",
    data: usuarios,
  });
});

// Obtener usuario por ID
app.get("/api/v1/usuarios/:id", (req, res) => {
  const { id } = req.params;

  try {
    const myId = parseInt(id);

    // Verificar si el ID es válido
    if (isNaN(myId)) {
      return res.status(400).json({
        message: "ID inválido",
      });
    }

    // Buscar el usuario por ID
    const usuario = usuarios.find((usuario) => usuario.id === myId);

    if (!usuario) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    // Si todo está bien, devolver usuario
    return res.status(200).json({
      message: "Usuario encontrado",
      data: usuario,
    });

  } catch (error) {
    // Manejo de errores inesperados
    return res.status(500).json({
      message: "Error al buscar usuario",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Funcionando en el puerto ${PORT}`);
});
