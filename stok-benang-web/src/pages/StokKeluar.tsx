import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { MinusCircle, Edit2, Trash2, Check, X } from 'lucide-react';

const StokKeluar = () => {
  const [benangList, setBenangList] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [form, setForm] = useState({ 
    benangId: '', 
    jumlah: '', 
    keterangan: '',
    tanggal: new Date().toISOString().split('T')[0]
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ jumlah: '', tanggal: '', keterangan: '' });

  const fetchData = async () => {
    const [bRes, hRes] = await Promise.all([
      api.get("/benang"),
      api.get("/transaksi/history")
    ]);
    setBenangList(bRes.data);
    setHistory(hRes.data.filter((t: any) => t.tipe === "KELUAR"));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/stok/keluar", form);
      setForm({ 
        benangId: '', 
        jumlah: '', 
        keterangan: '',
        tanggal: new Date().toISOString().split('T')[0]
      });
      fetchData();
      alert("Stok berhasil dikurangi!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Gagal mengurangi stok");
    }
  };

  const handleEdit = (t: any) => {
    setEditingId(t.id);
    setEditForm({ 
      jumlah: t.jumlah.toString(), 
      tanggal: t.tanggal.split('T')[0],
      keterangan: t.keterangan || ''
    });
  };

  const handleSaveEdit = async (id: number) => {
    try {
      await api.put(`/transaksi/${id}`, {
        ...editForm,
        jumlah: Number(editForm.jumlah)
      });
      setEditingId(null);
      fetchData();
    } catch (error) {
      alert("Gagal memperbarui transaksi");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Yakin ingin menghapus transaksi ini? Stok akan dikembalikan.")) {
      try {
        await api.delete(`/transaksi/${id}`);
        fetchData();
      } catch (error) {
        alert("Gagal menghapus transaksi");
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '1.875rem', fontWeight: '700' }}>Manajemen Stok Keluar</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 className="card-title">Catat Stok Keluar</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Tanggal</label>
            <input 
              type="date" 
              value={form.tanggal}
              onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
              style={{ width: '100%', padding: '0.625rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-main)' }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Pilih Benang</label>
            <select 
              value={form.benangId} 
              onChange={(e) => setForm({ ...form, benangId: e.target.value })}
              style={{ width: '100%', padding: '0.625rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-main)' }}
              required
            >
              <option value="">-- Pilih --</option>
              {benangList.map(b => <option key={b.id} value={b.id}>{b.nama} - {b.warna} (Sisa: {b.stok})</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Jumlah</label>
            <input 
              type="number" 
              value={form.jumlah}
              onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
              style={{ width: '100%', padding: '0.625rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-main)' }}
              required
            />
          </div>
          <button type="submit" className="btn btn-danger" style={{ height: '42px' }}>
            <MinusCircle size={18} />
            Kurangi Stok
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title">Riwayat Stok Keluar</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Benang</th>
                <th>Jumlah</th>
                <th>Keterangan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {history.map((t) => (
                <tr key={t.id}>
                  <td>
                    {editingId === t.id ? (
                      <input 
                        type="date" 
                        value={editForm.tanggal}
                        onChange={(e) => setEditForm({ ...editForm, tanggal: e.target.value })}
                        style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                      />
                    ) : (
                      new Date(t.tanggal).toLocaleDateString('id-ID')
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{t.benang.nama} - {t.benang.warna}</td>
                  <td>
                    {editingId === t.id ? (
                      <input 
                        type="number" 
                        value={editForm.jumlah}
                        onChange={(e) => setEditForm({ ...editForm, jumlah: e.target.value })}
                        style={{ width: '60px', padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                      />
                    ) : (
                      <span style={{ color: 'var(--danger)', fontWeight: 600 }}>-{t.jumlah}</span>
                    )}
                  </td>
                  <td>
                    {editingId === t.id ? (
                      <input 
                        type="text" 
                        value={editForm.keterangan}
                        onChange={(e) => setEditForm({ ...editForm, keterangan: e.target.value })}
                        style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                      />
                    ) : (
                      t.keterangan || "-"
                    )}
                  </td>
                  <td>
                    {editingId === t.id ? (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleSaveEdit(t.id)} style={{ border: 'none', background: 'none', color: 'var(--success)', cursor: 'pointer' }}><Check size={18} /></button>
                        <button onClick={() => setEditingId(null)} style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer' }}><X size={18} /></button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleEdit(t)} style={{ border: 'none', background: 'none', color: 'var(--primary)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                        <button onClick={() => handleDelete(t.id)} style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer' }}><Trash2 size={18} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default StokKeluar;
