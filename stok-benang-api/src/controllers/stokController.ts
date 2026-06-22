import { Request, Response } from "express";
import * as stokService from "../services/stokService";

export const getAllBenang = async (req: Request, res: Response) => {
  try {
    const data = await stokService.getSemuaBenang();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const handleStokMasuk = async (req: Request, res: Response) => {
  const { benangId, jumlah, keterangan, tanggal } = req.body;
  try {
    const data = await stokService.tambahStok(Number(benangId), Number(jumlah), keterangan, tanggal);
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const handleStokKeluar = async (req: Request, res: Response) => {
  const { benangId, jumlah, keterangan, tanggal } = req.body;
  try {
    const data = await stokService.kurangiStok(Number(benangId), Number(jumlah), keterangan, tanggal);
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getHistory = async (req: Request, res: Response) => {
  try {
    const data = await stokService.getRiwayatTransaksi();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTransaksi = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const data = await stokService.updateTransaksi(Number(id), req.body);
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTransaksi = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await stokService.deleteTransaksi(Number(id));
    res.json({ message: "Transaksi berhasil dihapus" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
