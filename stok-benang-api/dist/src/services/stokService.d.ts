export declare const getSemuaBenang: () => Promise<({
    transaksi: {
        id: number;
        tanggal: Date;
        benangId: number;
        jumlah: number;
        tipe: string;
        keterangan: string | null;
    }[];
} & {
    id: number;
    nama: string;
    warna: string;
    jenis: string;
    stok: number;
})[]>;
export declare const getBenangById: (id: number) => Promise<({
    transaksi: {
        id: number;
        tanggal: Date;
        benangId: number;
        jumlah: number;
        tipe: string;
        keterangan: string | null;
    }[];
} & {
    id: number;
    nama: string;
    warna: string;
    jenis: string;
    stok: number;
}) | null>;
export declare const tambahStok: (benangId: number, jumlah: number, keterangan: string, tanggal?: string) => Promise<{
    id: number;
    nama: string;
    warna: string;
    jenis: string;
    stok: number;
}>;
export declare const kurangiStok: (benangId: number, jumlah: number, keterangan: string, tanggal?: string) => Promise<{
    id: number;
    nama: string;
    warna: string;
    jenis: string;
    stok: number;
}>;
export declare const getRiwayatTransaksi: () => Promise<({
    benang: {
        id: number;
        nama: string;
        warna: string;
        jenis: string;
        stok: number;
    };
} & {
    id: number;
    tanggal: Date;
    benangId: number;
    jumlah: number;
    tipe: string;
    keterangan: string | null;
})[]>;
export declare const updateTransaksi: (id: number, data: {
    jumlah?: number;
    keterangan?: string;
    tanggal?: string;
}) => Promise<{
    id: number;
    tanggal: Date;
    benangId: number;
    jumlah: number;
    tipe: string;
    keterangan: string | null;
}>;
export declare const deleteTransaksi: (id: number) => Promise<{
    id: number;
    tanggal: Date;
    benangId: number;
    jumlah: number;
    tipe: string;
    keterangan: string | null;
}>;
//# sourceMappingURL=stokService.d.ts.map