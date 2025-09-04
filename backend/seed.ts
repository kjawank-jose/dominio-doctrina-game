import { AppDataSource } from "./data-source"; // Ajusta según tu configuración
import { Scripture } from "./models/Scripture";
import { Authority } from "./models/Authority";
import { scripture, authoritie } from "./seedData";

async function seed() {
  try {
    await AppDataSource.initialize();

    // Insertar autoridades
    for (const auth of authoritie) {
      const authority = Authority.create(auth);
      await authority.save();
    }

    // Insertar escrituras
    for (const scr of scripture) {
      const scripture = Scripture.create(scr);
      await scripture.save();
    }

    console.log("✅ Datos insertados correctamente");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error al insertar datos:", error);
    process.exit(1);
  }
}

seed();
