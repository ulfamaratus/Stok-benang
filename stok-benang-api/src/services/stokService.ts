import prisma from "../config/database";

export const getSemuaBenang = async () => {
  return await prisma.benang.findMany({
    include: { transaksi: true },
  });
};

export const getBenangById = async (id: number) => {
  return await prisma.benang.findUnique({
    where: { id },
    include: { transaksi: true },
  });
};

export const tambahStok = async (benangId: number, jumlah: number, keterangan: string, tanggal?: string) => {
  return await prisma.$transaction(async (tx) => {
    // Update stok benang
    const benang = await tx.benang.update({
      where: { id: benangId },
      data: {
        stok: { increment: jumlah },
      },
    });

    // Catat transaksi
    const transaksiData: any = {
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

export const kurangiStok = async (benangId: number, jumlah: number, keterangan: string, tanggal?: string) => {
  return await prisma.$transaction(async (tx) => {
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
    const transaksiData: any = {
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

export const getRiwayatTransaksi = async () => {
  return await prisma.transaksi.findMany({
    include: { benang: true },
    orderBy: { tanggal: "desc" },
  });
};

export const updateTransaksi = async (id: number, data: { jumlah?: number; keterangan?: string; tanggal?: string }) => {
  return await prisma.$transaction(async (tx) => {
    const oldTransaksi = await tx.transaksi.findUnique({ where: { id } });
    if (!oldTransaksi) throw new Error("Transaksi tidak ditemukan");

    if (data.jumlah !== undefined && data.jumlah !== oldTransaksi.jumlah) {
      const diff = data.jumlah - oldTransaksi.jumlah;
      const adjustment = oldTransaksi.tipe === "MASUK" ? diff : -diff;

      await tx.benang.update({
        where: { id: oldTransaksi.benangId },
        data: { stok: { increment: adjustment } },
      });
    }

    const transaksiData: any = {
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

export const deleteTransaksi = async (id: number) => {
  return await prisma.$transaction(async (tx) => {
    const transaksi = await tx.transaksi.findUnique({ where: { id } });
    if (!transaksi) throw new Error("Transaksi tidak ditemukan");

    const adjustment = transaksi.tipe === "MASUK" ? -transaksi.jumlah : transaksi.jumlah;

    await tx.benang.update({
      where: { id: transaksi.benangId },
      data: { stok: { increment: adjustment } },
    });

    return await tx.transaksi.delete({ where: { id } });
  });
};
