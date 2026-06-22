-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Benang" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nama" TEXT NOT NULL,
    "warna" TEXT NOT NULL,
    "jenis" TEXT NOT NULL,
    "stok" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Transaksi" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tanggal" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "benangId" INTEGER NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "tipe" TEXT NOT NULL,
    "keterangan" TEXT,
    CONSTRAINT "Transaksi_benangId_fkey" FOREIGN KEY ("benangId") REFERENCES "Benang" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");
