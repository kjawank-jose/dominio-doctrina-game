import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { User } from "../models/User";
import { AuthUtils } from "../utils/authUtils"; // ❌ FALTABA IMPORTAR

export class UserController {
    
    // Registrar nuevo usuario
    static register = async (req: Request, res: Response) => { 
        try {
            const userRepository = getRepository(User);
            const { username, password, years_in_seminary, ward, stake, teacher_name } = req.body;

            // ❌ VALIDACIÓN DE CAMPOS REQUERIDOS
            if (!username || !password) {
                return res.status(400).json({ 
                    error: "Username y password son requeridos" 
                });
            }

            // Verificar si el usuario ya existe
            const existingUser = await userRepository.findOne({ where: { username } });
            if (existingUser) {
                return res.status(400).json({ 
                    error: "El nombre de usuario ya existe" 
                });
            }

            // Hash de la contraseña
            const hashedPassword = await AuthUtils.hashPassword(password);

            // Crear nuevo usuario - ❌ ESTABA DUPLICADO
            const newUser = new User();
            newUser.username = username;
            newUser.password = hashedPassword; // ❌ FALTABA ASIGNAR LA CONTRASEÑA HASHEADA
            newUser.years_in_seminary = years_in_seminary || 1; // Valor por defecto
            newUser.ward = ward || "";
            newUser.stake = stake || "";
            newUser.teacher_name = teacher_name || "";

            // Guardar en base de datos
            await userRepository.save(newUser);

            res.status(201).json({
                message: "Usuario registrado exitosamente",
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    years_in_seminary: newUser.years_in_seminary,
                    ward: newUser.ward,
                    stake: newUser.stake,
                    teacher_name: newUser.teacher_name
                }
            });

        } catch (error) {
            console.error("Error registrando usuario:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Login de usuario - ❌ ESTABA FUERA DE LA CLASE
    static login = async (req: Request, res: Response) => {
        try {
            const userRepository = getRepository(User);
            const { username, password } = req.body;

            // Validación de campos requeridos
            if (!username || !password) {
                return res.status(400).json({ 
                    error: "Username y password son requeridos" 
                });
            }

            // Buscar usuario
            const user = await userRepository.findOne({ where: { username } });
            if (!user) {
                return res.status(400).json({ error: "Usuario no encontrado" });
            }

            // Verificar contraseña
            const isValidPassword = await AuthUtils.comparePassword(password, user.password);
            if (!isValidPassword) {
                return res.status(400).json({ error: "Contraseña incorrecta" });
            }

            // Generar token
            const token = AuthUtils.generateToken(user.id, user.username);

            // Actualizar token en usuario
            user.token = token;
            await userRepository.save(user);

            res.json({
                message: "Login exitoso",
                token: token,
                user: {
                    id: user.id,
                    username: user.username,
                    years_in_seminary: user.years_in_seminary,
                    ward: user.ward,
                    stake: user.stake,
                    teacher_name: user.teacher_name
                }
            });

        } catch (error) {
            console.error("Error en login:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // Obtener todos los usuarios
    static getAllUsers = async (req: Request, res: Response) => {
        try {
            const userRepository = getRepository(User);
            const users = await userRepository.find();
            
            res.json({
                count: users.length,
                users: users.map(user => ({
                    id: user.id,
                    username: user.username,
                    years_in_seminary: user.years_in_seminary,
                    ward: user.ward,
                    stake: user.stake,
                    teacher_name: user.teacher_name,
                    total_score: user.total_score,
                    created_at: user.created_at
                }))
            });

        } catch (error) {
            console.error("Error obteniendo usuarios:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // ❌ MÉTODO ADICIONAL RECOMENDADO - Obtener usuario por ID
    static getUserById = async (req: Request, res: Response) => {
        try {
            const userRepository = getRepository(User);
            const { id } = req.params;

            const user = await userRepository.findOne({ where: { id: parseInt(id) } });
            if (!user) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            res.json({
                user: {
                    id: user.id,
                    username: user.username,
                    years_in_seminary: user.years_in_seminary,
                    ward: user.ward,
                    stake: user.stake,
                    teacher_name: user.teacher_name,
                    total_score: user.total_score,
                    created_at: user.created_at
                }
            });

        } catch (error) {
            console.error("Error obteniendo usuario:", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    // ✅ Obtener usuario logueado
    static getMe = async (req: Request, res: Response) => {
        try {
            // Aquí deberías extraer el token del header y validarlo
            // Por ahora simulamos el usuario con id 1
            const userRepository = getRepository(User);
            const user = await userRepository.findOne({ where: { id: 1 } });
            if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
            res.json({
                id: user.id,
                username: user.username,
                score: user.total_score || 0,
            });
        } catch {
            res.status(500).json({ error: 'Error al obtener usuario' });
        }
    }

    // ✅ Sumar puntos al usuario
    static addScore = async (req: Request, res: Response) => {
        try {
            const { userId, points } = req.body;
            if (!userId || typeof points !== 'number') {
                return res.status(400).json({ error: 'Datos inválidos' });
            }
            const userRepository = getRepository(User);
            const user = await userRepository.findOne({ where: { id: userId } });
            if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
            user.total_score = (user.total_score || 0) + points;
            await userRepository.save(user);
            res.json({ newScore: user.total_score });
        } catch {
            res.status(500).json({ error: 'Error al actualizar puntaje' });
        }
    }
}