import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";

export class ScriptureController {
    
    // Obtener todas las escrituras
    static getAll = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const scriptures = await scriptureRepository.find();
            
            res.json({
                count: scriptures.length,
                scriptures: scriptures
            });

        } catch (error) {
            console.error("Error obteniendo escrituras:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Obtener escritura aleatoria
    static getRandom = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const scriptures = await scriptureRepository.find();
            
            if (scriptures.length === 0) {
                return res.status(404).json({ error: "No hay escrituras disponibles" });
            }

            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            // Actualizar contador de veces mostrada
            randomScripture.times_shown += 1;
            await scriptureRepository.save(randomScripture);

            res.json({
                scripture: randomScripture
            });

        } catch (error) {
            console.error("Error obteniendo escritura aleatoria:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Buscar por libro
    static getByBook = async (req: Request, res: Response) => {
        try {
            const { book } = req.params;
            const scriptureRepository = getRepository(Scripture);
            
            const scriptures = await scriptureRepository.find({ 
                where: { book: book.toUpperCase() } 
            });

            res.json({
                count: scriptures.length,
                scriptures: scriptures
            });

        } catch (error) {
            console.error("Error buscando por libro:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Crear nueva escritura (para admin)
    static create = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const { book, reference, key_phrase, full_text } = req.body;

            const newScripture = new Scripture();
            newScripture.book = book;
            newScripture.reference = reference;
            newScripture.key_phrase = key_phrase;
            newScripture.full_text = full_text;

            await scriptureRepository.save(newScripture);

            res.status(201).json({
                message: "Escritura creada exitosamente",
                scripture: newScripture
            });

        } catch (error) {
            console.error("Error creando escritura:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}