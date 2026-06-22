"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransaksi = exports.updateTransaksi = exports.getHistory = exports.handleStokKeluar = exports.handleStokMasuk = exports.getAllBenang = void 0;
const stokService = __importStar(require("../services/stokService"));
const getAllBenang = async (req, res) => {
    try {
        const data = await stokService.getSemuaBenang();
        res.json(data);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAllBenang = getAllBenang;
const handleStokMasuk = async (req, res) => {
    const { benangId, jumlah, keterangan, tanggal } = req.body;
    try {
        const data = await stokService.tambahStok(Number(benangId), Number(jumlah), keterangan, tanggal);
        res.json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.handleStokMasuk = handleStokMasuk;
const handleStokKeluar = async (req, res) => {
    const { benangId, jumlah, keterangan, tanggal } = req.body;
    try {
        const data = await stokService.kurangiStok(Number(benangId), Number(jumlah), keterangan, tanggal);
        res.json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.handleStokKeluar = handleStokKeluar;
const getHistory = async (req, res) => {
    try {
        const data = await stokService.getRiwayatTransaksi();
        res.json(data);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getHistory = getHistory;
const updateTransaksi = async (req, res) => {
    const { id } = req.params;
    try {
        const data = await stokService.updateTransaksi(Number(id), req.body);
        res.json(data);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateTransaksi = updateTransaksi;
const deleteTransaksi = async (req, res) => {
    const { id } = req.params;
    try {
        await stokService.deleteTransaksi(Number(id));
        res.json({ message: "Transaksi berhasil dihapus" });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.deleteTransaksi = deleteTransaksi;
//# sourceMappingURL=stokController.js.map