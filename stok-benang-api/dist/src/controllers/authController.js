"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.login = void 0;
const database_1 = __importDefault(require("../config/database"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
const login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await database_1.default.user.findUnique({ where: { username } });
        if (!user) {
            return res.status(401).json({ message: "Username atau password salah" });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Username atau password salah" });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.login = login;
const register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await database_1.default.user.create({
            data: {
                username,
                password: hashedPassword,
                role,
            },
        });
        res.status(201).json({ message: "User berhasil dibuat", user: { id: user.id, username: user.username, role: user.role } });
    }
    catch (error) {
        res.status(400).json({ message: "Username sudah digunakan atau data tidak valid" });
    }
};
exports.register = register;
//# sourceMappingURL=authController.js.map