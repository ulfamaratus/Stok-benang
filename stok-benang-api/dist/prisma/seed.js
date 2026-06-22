"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();
async function main() {
    // Create Users
    const adminPassword = await bcrypt.hash("admin123", 10);
    const petugasPassword = await bcrypt.hash("petugas123", 10);
    await prisma.user.upsert({
        where: { username: "admin" },
        update: {},
        create: {
            username: "admin",
            password: adminPassword,
            role: "ADMIN",
        },
    });
    await prisma.user.upsert({
        where: { username: "petugas" },
        update: {},
        create: {
            username: "petugas",
            password: petugasPassword,
            role: "PETUGAS",
        },
    });
    // Create Yarns
    const yarns = [
        { nama: "Benang Panther", warna: "Putih", jenis: "40/2", stok: 148 },
        { nama: "Benang Yamalon", warna: "Hitam", jenis: "40/2", stok: 44 },
        { nama: "Benang Matrix", warna: "Hitam", jenis: "40/2", stok: 140 },
        { nama: "Benang Obras", warna: "Putih", jenis: "Obras", stok: 70 },
    ];
    for (const y of yarns) {
        const existing = await prisma.benang.findFirst({ where: { nama: y.nama, warna: y.warna } });
        if (!existing) {
            await prisma.benang.create({
                data: y,
            });
        }
    }
    console.log("Seeding finished.");
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map