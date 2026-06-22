"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransaksi = exports.updateTransaksi = exports.getRiwayatTransaksi = exports.kurangiStok = exports.tambahStok = exports.getBenangById = exports.getSemuaBenang = void 0;
const database_1 = __importDefault(require("../config/database"));
const getSemuaBenang = async () => {
    return await database_1.default.benang.findMany({
        include: { transaksi: true },
    });
};
exports.getSemuaBenang = getSemuaBenang;
const getBenangById = async (id) => {
    return await database_1.default.benang.findUnique({
        where: { id },
        include: { transaksi: true },
    });
};
exports.getBenangById = getBenangById;
const tambahStok = async (benangId, jumlah, keterangan, tanggal) => {
    return await database_1.default.$transaction(async (tx) => {
        // Update stok benang
        const benang = await tx.benang.update({
            where: { id: benangId },
            data: {
                stok: { increment: jumlah },
            },
        });
        // Catat transaksi
        const transaksiData = {
            benangId,
            jumlah,
            tipe: "MASUK",
            keterangan,
        };
        if (tanggal !== undefined) {
            transaksiData.tanggal = new Date(tanggal);
        }
        await tx.transaksi.create({
            data: transaksiData,
        });
        return benang;
    });
};
exports.tambahStok = tambahStok;
const kurangiStok = async (benangId, jumlah, keterangan, tanggal) => {
    return await database_1.default.$transaction(async (tx) => {
        const benang = await tx.benang.findUnique({ where: { id: benangId } });
        if (!benang || benang.stok < jumlah) {
            throw new Error("Stok tidak mencukupi!");
        }
        // Update stok benang
        const updatedBenang = await tx.benang.update({
            where: { id: benangId },
            data: {
                stok: { decrement: jumlah },
            },
        });
        // Catat transaksi
        const transaksiData = {
            benangId,
            jumlah,
            tipe: "KELUAR",
            keterangan,
        };
        if (tanggal !== undefined) {
            transaksiData.tanggal = new Date(tanggal);
        }
        await tx.transaksi.create({
            data: transaksiData,
        });
        return updatedBenang;
    });
};
exports.kurangiStok = kurangiStok;
const getRiwayatTransaksi = async () => {
    return await database_1.default.transaksi.findMany({
        include: { benang: true },
        orderBy: { tanggal: "desc" },
    });
};
exports.getRiwayatTransaksi = getRiwayatTransaksi;
const updateTransaksi = async (id, data) => {
    return await database_1.default.$transaction(async (tx) => {
        const oldTransaksi = await tx.transaksi.findUnique({ where: { id } });
        if (!oldTransaksi)
            throw new Error("Transaksi tidak ditemukan");
        if (data.jumlah !== undefined && data.jumlah !== oldTransaksi.jumlah) {
            const diff = data.jumlah - oldTransaksi.jumlah;
            const adjustment = oldTransaksi.tipe === "MASUK" ? diff : -diff;
            await tx.benang.update({
                where: { id: oldTransaksi.benangId },
                data: { stok: { increment: adjustment } },
            });
        }
        const transaksiData = {
            jumlah: data.jumlah,
            keterangan: data.keterangan,
        };
        if (data.tanggal !== undefined && !isNaN(new Date(data.tanggal).getTime())) {
            transaksiData.tanggal = new Date(data.tanggal);
        }
        return await tx.transaksi.update({
            where: { id },
            data: transaksiData,
        });
    });
};
exports.updateTransaksi = updateTransaksi;
const deleteTransaksi = async (id) => {
    return await database_1.default.$transaction(async (tx) => {
        const transaksi = await tx.transaksi.findUnique({ where: { id } });
        if (!transaksi)
            throw new Error("Transaksi tidak ditemukan");
        const adjustment = transaksi.tipe === "MASUK" ? -transaksi.jumlah : transaksi.jumlah;
        await tx.benang.update({
            where: { id: transaksi.benangId },
            data: { stok: { increment: adjustment } },
        });
        return await tx.transaksi.delete({ where: { id } });
    });
};
exports.deleteTransaksi = deleteTransaksi;
//# sourceMappingURL=stokService.js.map