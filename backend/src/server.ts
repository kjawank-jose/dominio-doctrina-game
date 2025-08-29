import { getRepository } from "typeorm";
import { Scripture } from "./models/Scripture";
import { scriptureData } from "./utils/seedData";
import "reflect-metadata";
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createConnection } from "typeorm";
import userRoutes from "./routes/userRoutes";
import scriptureRoutes from "./routes/scriptureRoutes";
import gameRoutes from "./routes/gameRoutes";
import { Authority } from "./models/Authority";
import { authorityData } from "./utils/authorityData";

// Configurar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/images', express.static('public/images'));

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

// Routes
app.use("/api", userRoutes);
app.use("/api", scriptureRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: '🚀 Servidor de Dominio de la Doctrina funcionando',
    timestamp: new Date().toISOString()
  });
});

// Después de las otras rutas:
app.use("/api", gameRoutes);

// SOLO UNA conexión a la base de datos
createConnection()
  .then(async () => {
    console.log("✅ Base de datos conectada");
    
    // Ejecutar seed manualmente
    const scriptureRepository = getRepository(Scripture);
    const count = await scriptureRepository.count();
    console.log(`📊 Escrituras en BD: ${count}`);
    
    if (count === 0) {
        console.log("🔧 Insertando escrituras manualmente...");
        await scriptureRepository.save(scriptureData);
        console.log("✅ 100 escrituras insertadas");
    }
    
    const authorityRepository = getRepository(Authority);
    const authorityCount = await authorityRepository.count();
    if (authorityCount === 0) {
    await authorityRepository.save(authorityData);
    console.log("✅ 18 autoridades insertadas");
    }

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`🎮 Servidor ejecutándose en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("❌ Error conectando a la base de datos:", error);
  });