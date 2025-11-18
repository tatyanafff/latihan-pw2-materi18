// src/PegawaiApp.jsx
import React, { useEffect, useState } from "react";
import API from "/api";

export default function PegawaiApp() {
  const [pegawai, setPegawai] = useState([]);
  const [form, setForm] = useState({ nama: "", jabatan: "", gaji: "" });
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    const res = await API.get("/pegawai");
    setPegawai(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/pegawai/${editId}`, form);
    } else {
      await API.post("/pegawai", form);
    }

    setForm({ nama: "", jabatan: "", gaji: "" });
    setEditId(null);
    loadData();
  };

  const handleEdit = (p) => {
    setForm({
      nama: p.nama,
      jabatan: p.jabatan,
      gaji: p.gaji,
    });
    setEditId(p.id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/pegawai/${id}`);
    loadData();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Manajemen Pegawai</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Nama"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
        />
        <input
          placeholder="Jabatan"
          value={form.jabatan}
          onChange={(e) => setForm({ ...form, jabatan: e.target.value })}
        />
        <input
          placeholder="Gaji"
          type="number"
          value={form.gaji}
          onChange={(e) => setForm({ ...form, gaji: e.target.value })}
        />

        <button type="submit">
          {editId ? "Update Pegawai" : "Tambah Pegawai"}
        </button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Jabatan</th>
            <th>Gaji</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {pegawai.map((p) => (
            <tr key={p.id}>
              <td>{p.nama}</td>
              <td>{p.jabatan}</td>
              <td>{p.gaji}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
