import { Router } from "express";
import { GameController } from "../controllers/gameController";

const router = Router();

// Juego 1: Elige la frase clave
router.get("/games/choose-key-phrase", GameController.chooseKeyPhrase);

// Juego 2: Elige la referencia  
router.get("/games/choose-reference", GameController.chooseReference);

// Juego 3: Completa la frase
router.get("/games/complete-phrase", GameController.completePhrase);

// Juego 4: Ordena la frase
router.get("/games/order-phrase", GameController.orderPhrase);

// Juego 5: Identificando a las autoridades generales
router.get("/games/identify-authority", GameController.identifyAuthority);

// Verificar respuesta
router.post("/games/check-answer", GameController.checkAnswer);

export default router;