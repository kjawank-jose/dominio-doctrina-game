import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";

export class GameController {

    // Juego 1: Elige la frase clave correcta
    static chooseKeyPhrase = async (req: Request, res: Response) => {
        try {
            const scriptureRepository = getRepository(Scripture);
            
            // 1. Obtener escritura aleatoria
            const scriptures = await scriptureRepository.find();
            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            // 2. Obtener 4 opciones incorrectas aleatorias
            const wrongOptions = scriptures
                .filter(s => s.id !== randomScripture.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .map(s => s.key_phrase);
            
            // 3. Mezclar opciones (1 correcta + 4 incorrectas)
            const allOptions = [
                randomScripture.key_phrase,
                ...wrongOptions
            ].sort(() => Math.random() - 0.5);
            
            // 4. Devoler pregunta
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
            
            // 1. Obtener escritura aleatoria
            const scriptures = await scriptureRepository.find();
            const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
            
            // 2. Obtener 4 opciones incorrectas aleatorias
            const wrongOptions = scriptures
                .filter(s => s.id !== randomScripture.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .map(s => s.reference);
            
            // 3. Mezclar opciones
            const allOptions = [
                randomScripture.reference,
                ...wrongOptions
            ].sort(() => Math.random() - 0.5);
            
            // 4. Devoler pregunta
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

    // Juego 3: Completa la frase
static completePhrase = async (req: Request, res: Response) => {
    try {
        const scriptureRepository = getRepository(Scripture);
        const scriptures = await scriptureRepository.find();
        const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
        
        // Crear frase con palabras faltantes (máximo 3 palabras)
        const words = randomScripture.full_text.split(' ');
        const wordsToHide = Math.min(3, Math.floor(words.length * 0.3)); // 30% de las palabras
        
        const hiddenIndices: number[] = [];
        while (hiddenIndices.length < wordsToHide) {
            const randomIndex = Math.floor(Math.random() * words.length);
            if (!hiddenIndices.includes(randomIndex) && words[randomIndex].length > 3) {
                hiddenIndices.push(randomIndex);
            }
        }
        
        const phraseWithGaps = words.map((word, index) => 
            hiddenIndices.includes(index) ? '________' : word
        ).join(' ');
        
        const correctAnswers = hiddenIndices.map(index => words[index]);
        
        res.json({
            gameType: "complete_phrase",
            phrase: phraseWithGaps,
            correctAnswers: correctAnswers,
            scriptureId: randomScripture.id,
            reference: randomScripture.reference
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
        
        // Dividir la frase en palabras y mezclarlas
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

// Actualizar el método checkAnswer para los nuevos juegos
static checkAnswer = async (req: Request, res: Response) => {
    try {
        const { scriptureId, userAnswer, gameType } = req.body;
        
        const scriptureRepository = getRepository(Scripture);
        const scripture = await scriptureRepository.findOne({ where: { id: scriptureId } });
        
        if (!scripture) {
            return res.status(404).json({ error: "Escritura no encontrada" });
        }
        
        let isCorrect = false;
        
        switch (gameType) {
            case "choose_key_phrase":
                isCorrect = userAnswer === scripture.key_phrase;
                break;
            case "choose_reference":
                isCorrect = userAnswer === scripture.reference;
                break;
            case "complete_phrase":
                // userAnswer es un array de palabras [palabra1, palabra2, ...]
                isCorrect = Array.isArray(userAnswer) && 
                           userAnswer.length > 0 &&
                           userAnswer.every((word, index) => 
                               scripture.full_text.includes(word));
                break;
            case "order_phrase":
                // userAnswer es un array de palabras en el orden del usuario
                isCorrect = Array.isArray(userAnswer) && 
                           userAnswer.join(' ') === scripture.full_text;
                break;
            default:
                return res.status(400).json({ error: "Tipo de juego no válido" });
        }
        
        // Actualizar estadísticas
        if (isCorrect) {
            scripture.correct_answers += 1;
        }
        scripture.times_shown += 1;
        await scriptureRepository.save(scripture);
        
        res.json({
            isCorrect,
            correctAnswer: gameType === "choose_key_phrase" ? scripture.key_phrase :
                          gameType === "choose_reference" ? scripture.reference :
                          gameType === "complete_phrase" ? "Verificar palabras" :
                          scripture.full_text,
            fullText: scripture.full_text,
            message: isCorrect ? "✅ ¡Correcto!" : "❌ Incorrecto"
        });
        
    } catch (error) {
        console.error("Error verificando respuesta:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}

}