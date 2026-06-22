import { useEffect, useState } from 'react';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { FileDown, Download } from 'lucide-react';

const Laporan = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await api.get("/benang");
      setData(response.data);
    };
    fetchData();
  }, []);

  const exportPDF = () => {
    alert("Fitur Ekspor PDF sedang disiapkan...");
    // In a real app, this would call a backend endpoint that returns a PDF stream
  };

  const exportExcel = () => {
    alert("Fitur Ekspor Excel sedang disiapkan...");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ marginBottom: '0.5rem', fontSize: '1.875rem', fontWeight: '700' }}>Halaman Laporan</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Cetak dan ekspor laporan stok benang</p>
      
      <div className="dashboard-grid">
        <div className="card">
          <h3 className="card-title">Filter Laporan</h3>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Jenis Laporan</label>
            <select style={{ width: '100%', padding: '0.625rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <option>Laporan Stok Terkini</option>
              <option>Laporan Transaksi Bulanan</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={exportPDF} className="btn btn-danger" style={{ flex: 1 }}>
              <FileDown size={18} />
              Export PDF
            </button>
            <button onClick={exportExcel} className="btn btn-success" style={{ flex: 1 }}>
              <Download size={18} />
              Export Excel (CSV)
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Preview Laporan</h3>
          <div className="table-container">
            <table style={{ fontSize: '0.8125rem' }}>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Warna</th>
                  <th>Jenis</th>
                  <th>Stok</th>
                </tr>
              </thead>
              <tbody>
                {data.map(item => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.nama}</td>
                    <td>{item.warna}</td>
                    <td>{item.jenis}</td>
                    <td>{item.stok}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Laporan;
