import { Router } from "express";
import * as authController from "../controllers/authController";
import * as stokController from "../controllers/stokController";
import { authenticateJWT, authorizeRole } from "../middleware/authMiddleware";

const router = Router();

// Auth Routes
router.post("/auth/register", authController.register as any);
router.post("/auth/login", authController.login as any);

// Stock Routes (Protected)
router.get("/benang", authenticateJWT as any, stokController.getAllBenang as any);
router.post("/stok/masuk", authenticateJWT as any, stokController.handleStokMasuk as any);
router.post("/stok/keluar", authenticateJWT as any, stokController.handleStokKeluar as any);
router.get("/transaksi/history", authenticateJWT as any, stokController.getHistory as any);
router.put("/transaksi/:id", authenticateJWT as any, stokController.updateTransaksi as any);
router.delete("/transaksi/:id", authenticateJWT as any, stokController.deleteTransaksi as any);

// Admin Only Routes
router.get("/admin/dashboard", authenticateJWT as any, authorizeRole(["ADMIN"]) as any, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

export default router;
