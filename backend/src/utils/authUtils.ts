import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET || "mi_clave_secreta_del_juego";

export class AuthUtils {
    
    // Hash de contraseña
    static async hashPassword(password: string): Promise<string> {
        return await bcrypt.hash(password, 10);
    }

    // Verificar contraseña
    static async comparePassword(password: string, hash: string): Promise<boolean> {
        return await bcrypt.compare(password, hash);
    }

    // Generar JWT token
    static generateToken(userId: number, username: string): string {
        return jwt.sign(
            { id: userId, username: username },
            JWT_SECRET,
            { expiresIn: "7d" }
        );
    }

    // Verificar JWT token
    static verifyToken(token: string): any {
        try {
            return jwt.verify(token, JWT_SECRET);
        } catch (error) {
            return null;
        }
    }
}