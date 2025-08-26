import { Router } from "express";
import { ScriptureController } from "../controllers/scriptureController";
import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";
import { scriptureData } from "../utils/seedData";

const router = Router();

// Rutas existentes
router.get("/scriptures", ScriptureController.getAll);
router.get("/scriptures/random", ScriptureController.getRandom);
router.get("/scriptures/book/:book", ScriptureController.getByBook);
router.post("/scriptures", ScriptureController.create);

// Ruta temporal para debug
router.get("/scriptures/debug", async (req, res) => {
    try {
        const scriptureRepository = getRepository(Scripture);
        const existingScriptures = await scriptureRepository.find();
        
        const existingReferences = existingScriptures.map(s => s.reference);
        const allReferences = scriptureData.map(s => s.reference);
        
        const missingScriptures = scriptureData.filter(
            s => !existingReferences.includes(s.reference)
        );

        res.json({
            total_in_db: existingScriptures.length,
            total_expected: scriptureData.length,
            missing_count: missingScriptures.length,
            missing_references: missingScriptures.map(s => s.reference),
            missing_scriptures: missingScriptures
        });

    } catch (error) {
        res.status(500).json({ error: "Error en debug" });
    }
});

// ESTA LÍNEA ES CRÍTICA - DEBE ESTAR AL FINAL:
export default router;