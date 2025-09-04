import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";
import { Authority } from "../models/Authority";
import { authorityData } from "../utils/authorityData";

export class GameController {

    // Juego 1: Elige la frase clave correcta
    static chooseKeyPhrase = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const scriptures = await scriptureRepository.find();
            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            const wrongOptions = scriptures
                .filter(s => s.id !== randomScripture.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .map(s => s.key_phrase);
            
            const allOptions = [
                randomScripture.key_phrase,
                ...wrongOptions
            ].sort(() => Math.random() - 0.5);
            
            res.json({
                gameType: "choose_key_phrase",
                reference: randomScripture.reference,
                options: allOptions,
                correctAnswer: randomScripture.key_phrase,
                scriptureId: randomScripture.id
            });
            
        } catch (error) {
            console.error("Error en juego chooseKeyPhrase:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Juego 2: Elige la referencia correcta
    static chooseReference = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const scriptures = await scriptureRepository.find();
            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            const wrongOptions = scriptures
                .filter(s => s.id !== randomScripture.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .map(s => s.reference);
            
            const allOptions = [
                randomScripture.reference,
                ...wrongOptions
            ].sort(() => Math.random() - 0.5);
            
            res.json({
                gameType: "choose_reference",
                keyPhrase: randomScripture.key_phrase,
                options: allOptions,
                correctAnswer: randomScripture.reference,
                scriptureId: randomScripture.id
            });
            
        } catch (error) {
            console.error("Error en juego chooseReference:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Juego 3: Completa la frase (mejorado)
static completePhrase = async (req: Request, res: Response) => {
    try {
        const scriptureRepository = getRepository(Scripture);
        const scriptures = await scriptureRepository.find();
        const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];

        const words = randomScripture.full_text.split(' ');

        // Determinar cantidad de palabras a ocultar según longitud del texto
        const hideRatio = Math.min(0.5, Math.max(0.3, words.length / 100)); // entre 30% y 50%
        const wordsToHide = Math.max(3, Math.floor(words.length * hideRatio));

        const hiddenIndices: number[] = [];
        const minDistance = 2; // Evitar palabras consecutivas

        // Crear lista de índices candidatos que tengan más de 3 caracteres
        const candidates = words.map((w, i) => (w.length > 3 ? i : -1)).filter(i => i !== -1);

        // Barajar índices candidatos
        const shuffled = candidates.sort(() => Math.random() - 0.5);

        // Seleccionar palabras para ocultar respetando distancia mínima
        for (const idx of shuffled) {
            if (hiddenIndices.length >= wordsToHide) break;
            if (!hiddenIndices.some(i => Math.abs(i - idx) < minDistance)) {
                hiddenIndices.push(idx);
            }
        }

        const phraseWithGaps = words.map((word, index) =>
            hiddenIndices.includes(index) ? '________' : word
        ).join(' ');

        const correctAnswers = hiddenIndices.map(index => words[index]);

        // Definir dificultad según cantidad de palabras ocultas
        let difficulty = 'easy';
        const ratio = correctAnswers.length / words.length;
        if (ratio > 0.35 && ratio <= 0.5) difficulty = 'medium';
        else if (ratio > 0.5) difficulty = 'hard';

        res.json({
            gameType: "complete_phrase",
            phrase: phraseWithGaps,
            correctAnswers,
            scriptureId: randomScripture.id,
            reference: randomScripture.reference,
            difficulty
        });

    } catch (error) {
        console.error("Error en juego completePhrase:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}



    // Juego 4: Ordena la frase
    static orderPhrase = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            const scriptures = await scriptureRepository.find();
            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            const words = randomScripture.full_text.split(' ');
            const shuffledWords = [...words].sort(() => Math.random() - 0.5);
            
            res.json({
                gameType: "order_phrase",
                shuffledWords: shuffledWords,
                correctOrder: words,
                scriptureId: randomScripture.id,
                reference: randomScripture.reference
            });
            
        } catch (error) {
            console.error("Error en juego orderPhrase:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Juego 5: Identifica a la autoridad
    static identifyAuthority = async (req: Request, res: Response) => {
        try {
            const authorityRepository = getRepository(Authority);
            const authorities = await authorityRepository.find();
            
            const randomAuthority = authorities[Math.floor(Math.random() * authorities.length)];
            
            const wrongOptions = authorities
                .filter(a => a.id !== randomAuthority.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .map(a => a.name);
            
            const allOptions = [
                randomAuthority.name,
                ...wrongOptions
            ].sort(() => Math.random() - 0.5);
            
            randomAuthority.timesShown += 1;
            await authorityRepository.save(randomAuthority);
            
            res.json({
                gameType: "identify_authority",
                imageUrl: randomAuthority.imageUrl,
                options: allOptions,
                correctAnswer: randomAuthority.name,
                authorityId: randomAuthority.id,
                calling: randomAuthority.calling
            });
            
        } catch (error) {
            console.error("Error en juego identifyAuthority:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Verificar respuesta
    static checkAnswer = async (req: Request, res: Response) => {
        try {
            const { scriptureId, userAnswer, gameType, authorityId } = req.body;
            
            let isCorrect = false;
            let correctAnswer = "";
            let fullText = "";
            
            switch (gameType) {
                case "choose_key_phrase":
                case "choose_reference":
                case "complete_phrase":
                case "order_phrase":
                    const scriptureRepository = getRepository(Scripture);
                    const scripture = await scriptureRepository.findOne({ where: { id: scriptureId } });
                    
                    if (!scripture) {
                        return res.status(404).json({ error: "Escritura no encontrada" });
                    }
                    
                    if (gameType === "choose_key_phrase") {
                        isCorrect = userAnswer === scripture.key_phrase;
                        correctAnswer = scripture.key_phrase;
                    } else if (gameType === "choose_reference") {
                        isCorrect = userAnswer === scripture.reference;
                        correctAnswer = scripture.reference;
                    } else if (gameType === "complete_phrase") {
                        isCorrect = Array.isArray(userAnswer) && userAnswer.every(word => scripture.full_text.includes(word));
                        correctAnswer = "Verificar palabras";
                    } else if (gameType === "order_phrase") {
                        isCorrect = Array.isArray(userAnswer) && userAnswer.join(' ') === scripture.full_text;
                        correctAnswer = scripture.full_text;
                    }
                    
                    fullText = scripture.full_text;
                    
                    if (isCorrect) {
                        scripture.correct_answers += 1;
                    }
                    scripture.times_shown += 1;
                    await scriptureRepository.save(scripture);
                    break;
                
                case "identify_authority":
                    const authorityRepository = getRepository(Authority);
                    const authority = await authorityRepository.findOne({ where: { id: authorityId } });
                    
                    if (!authority) {
                        return res.status(404).json({ error: "Autoridad no encontrada" });
                    }
                    
                    isCorrect = userAnswer === authority.name;
                    correctAnswer = authority.name;
                    fullText = authority.calling;
                    
                    if (isCorrect) {
                        authority.correctAnswers += 1;
                    }
                    authority.timesShown += 1;
                    await authorityRepository.save(authority);
                    break;
                
                default:
                    return res.status(400).json({ error: "Tipo de juego no válido" });
            }
            
            res.json({
                isCorrect,
                correctAnswer,
                fullText,
                message: isCorrect ? "✅ ¡Correcto!" : "❌ Incorrecto"
            });
            
        } catch (error) {
            console.error("Error verificando respuesta:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}