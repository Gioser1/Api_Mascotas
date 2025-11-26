// server.js (versión ESM lista para nodemon)
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// ----------------------------------------
// 👥 Dueños (15 registros)
// ----------------------------------------
let owners = [
  { id: 1, nombre: "Juan", correo: "juan@gmail.com", telefono: "3001234567" },
  { id: 2, nombre: "Laura", correo: "laura@gmail.com", telefono: "3019876543" },
  { id: 3, nombre: "Andrés", correo: "andres@gmail.com", telefono: "3025556677" },
  { id: 4, nombre: "Carolina", correo: "carolina@gmail.com", telefono: "3004448899" },
  { id: 5, nombre: "Miguel", correo: "miguel@gmail.com", telefono: "3031239988" },
  { id: 6, nombre: "Sofía", correo: "sofia@gmail.com", telefono: "3042223344" },
  { id: 7, nombre: "Camilo", correo: "camilo@gmail.com", telefono: "3057778899" },
  { id: 8, nombre: "Daniela", correo: "daniela@gmail.com", telefono: "3061112233" },
  { id: 9, nombre: "Felipe", correo: "felipe@gmail.com", telefono: "3073334455" },
  { id: 10, nombre: "Valentina", correo: "valentina@gmail.com", telefono: "3088887766" },
  { id: 11, nombre: "Pablo", correo: "pablo@gmail.com", telefono: "3109991111" },
  { id: 12, nombre: "Marta", correo: "marta@gmail.com", telefono: "3113332222" },
  { id: 13, nombre: "Santiago", correo: "santiago@gmail.com", telefono: "3124445555" },
  { id: 14, nombre: "Camila", correo: "camila@gmail.com", telefono: "3136667777" },
  { id: 15, nombre: "Juliana", correo: "juliana@gmail.com", telefono: "3148889999" },
];

// ----------------------------------------
// 🐾 Mascotas (15 registros)
// ----------------------------------------
let pets = [
  { id: 1, nombre: "Firulais", tipo: "perro", edad: 4, id_dueño: 1 },
  { id: 2, nombre: "Michi", tipo: "gato", edad: 2, id_dueño: 2 },
  { id: 3, nombre: "Rocky", tipo: "perro", edad: 3, id_dueño: 3 },
  { id: 4, nombre: "Luna", tipo: "gato", edad: 1, id_dueño: 4 },
  { id: 5, nombre: "Toby", tipo: "perro", edad: 5, id_dueño: 5 },
  { id: 6, nombre: "Nala", tipo: "gato", edad: 2, id_dueño: 6 },
  { id: 7, nombre: "Max", tipo: "perro", edad: 6, id_dueño: 7 },
  { id: 8, nombre: "Coco", tipo: "loro", edad: 3, id_dueño: 8 },
  { id: 9, nombre: "Bunny", tipo: "conejo", edad: 1, id_dueño: 9 },
  { id: 10, nombre: "Tigre", tipo: "gato", edad: 4, id_dueño: 10 },
  { id: 11, nombre: "Rex", tipo: "perro", edad: 7, id_dueño: 11 },
  { id: 12, nombre: "Pelusa", tipo: "gato", edad: 5, id_dueño: 12 },
  { id: 13, nombre: "Kira", tipo: "perro", edad: 3, id_dueño: 13 },
  { id: 14, nombre: "Loki", tipo: "hurón", edad: 2, id_dueño: 14 },
  { id: 15, nombre: "Simba", tipo: "gato", edad: 4, id_dueño: 15 },
];

// ----------------------------------------
// 📌 CRUD DUEÑOS
// ----------------------------------------
app.get("/owners", (req, res) => res.json({ message: "Lista de dueños", data: owners }));

app.get("/owners/:id", (req, res) => {
  const owner = owners.find((o) => o.id === parseInt(req.params.id));
  if (!owner) return res.status(404).json({ message: "Dueño no encontrado" });
  res.json({ message: "Dueño encontrado", data: owner });
});

app.post("/owners", (req, res) => {
  const { nombre, correo, telefono } = req.body;
  if (!nombre || !correo || !telefono)
    return res.status(400).json({ message: "Campos requeridos faltantes" });
  const newOwner = { id: owners.length + 1, nombre, correo, telefono };
  owners.push(newOwner);
  res.status(201).json({ message: "Dueño creado exitosamente", data: newOwner });
});

app.put("/owners/:id", (req, res) => {
  const owner = owners.find((o) => o.id === parseInt(req.params.id));
  if (!owner) return res.status(404).json({ message: "Dueño no encontrado" });
  const { nombre, correo, telefono } = req.body;
  owner.nombre = nombre || owner.nombre;
  owner.correo = correo || owner.correo;
  owner.telefono = telefono || owner.telefono;
  res.json({ message: "Dueño actualizado correctamente", data: owner });
});

app.delete("/owners/:id", (req, res) => {
  const index = owners.findIndex((o) => o.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Dueño no encontrado" });
  owners.splice(index, 1);
  res.json({ message: "Dueño eliminado correctamente" });
});

// ----------------------------------------
// 🐶 CRUD MASCOTAS
// ----------------------------------------
app.get("/pets", (req, res) => {
  const { tipo } = req.query;
  const data = tipo
    ? pets.filter((p) => p.tipo.toLowerCase() === tipo.toLowerCase())
    : pets;
  res.json({ message: tipo ? `Mascotas tipo ${tipo}` : "Lista de mascotas", data });
});

app.get("/pets/:id", (req, res) => {
  const pet = pets.find((p) => p.id === parseInt(req.params.id));
  if (!pet) return res.status(404).json({ message: "Mascota no encontrada" });
  res.json({ message: "Mascota encontrada", data: pet });
});

app.post("/pets", (req, res) => {
  const { nombre, tipo, edad, id_dueño } = req.body;
  if (!nombre || !tipo || !edad || !id_dueño)
    return res.status(400).json({ message: "Campos requeridos faltantes" });
  const owner = owners.find((o) => o.id === parseInt(id_dueño));
  if (!owner) return res.status(404).json({ message: "Dueño no encontrado" });
  const newPet = { id: pets.length + 1, nombre, tipo, edad, id_dueño };
  pets.push(newPet);
  res.status(201).json({ message: "Mascota creada correctamente", data: newPet });
});

app.put("/pets/:id", (req, res) => {
  const pet = pets.find((p) => p.id === parseInt(req.params.id));
  if (!pet) return res.status(404).json({ message: "Mascota no encontrada" });
  const { nombre, tipo, edad, id_dueño } = req.body;
  Object.assign(pet, { nombre, tipo, edad, id_dueño });
  res.json({ message: "Mascota actualizada correctamente", data: pet });
});

app.delete("/pets/:id", (req, res) => {
  const index = pets.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Mascota no encontrada" });
  pets.splice(index, 1);
  res.json({ message: "Mascota eliminada correctamente" });
});

// ----------------------------------------
// 🐾 Nueva ruta: descripciones de mascotas
// ----------------------------------------
app.get("/pets/descriptions", (req, res) => {
  const descriptions = pets.map((p) => {
    const dueño = owners.find((o) => o.id === p.id_dueño);
    return {
      id: p.id,
      descripcion: `${p.nombre} es un ${p.tipo} de ${p.edad} años, perteneciente a ${dueño?.nombre || "sin dueño"}.`,
    };
  });
  res.json({ message: "Descripciones de mascotas", data: descriptions });
});

// ----------------------------------------
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
