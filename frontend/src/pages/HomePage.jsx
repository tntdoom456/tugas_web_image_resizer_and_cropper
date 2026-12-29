import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:3000/presets";

export default function HomePage() {
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // State form Tambah / Edit
  const [editId, setEditId] = useState(null);
  const [tujuan, setTujuan] = useState("");
  const [lebar, setLebar] = useState(800);
  const [tinggi, setTinggi] = useState(600);
  const [rasio, setRasio] = useState("4:3");
  const [badge, setBadge] = useState("bg-primary");

  const fetchPresets = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Gagal memuat data dari server NestJS");
      const data = await res.json();
      setPresets(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPresets();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setTujuan("");
    setLebar(800);
    setTinggi(600);
    setRasio("4:3");
    setBadge("bg-primary");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const payload = {
      tujuan,
      lebar: Number(lebar),
      tinggi: Number(tinggi),
      rasio,
      badge,
    };

    try {
      const url = editId ? `${API_URL}/${editId}` : API_URL;
      const method = editId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;
        throw new Error(pesan || "Gagal menyimpan data");
      }

      resetForm();
      fetchPresets();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleEditClick = (item) => {
    setEditId(item.id);
    setTujuan(item.tujuan);
    setLebar(item.lebar);
    setTinggi(item.tinggi);
    setRasio(item.rasio);
    setBadge(item.badge);
  };

  const handleDelete = async (id, namaTujuan) => {
    if (!window.confirm(`Hapus preset "${namaTujuan}"?`)) return;
    try {
      setErrorMsg("");
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Gagal menghapus preset");
      }
      if (editId === id) resetForm();
      fetchPresets();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <main className="container">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card bg-white shadow-sm border-0">
            <div className="card-body py-4 text-center">
              <h2 className="card-title fw-bold text-primary">
                Selamat Datang di Editor Gambar
              </h2>
              <p className="card-text text-muted mb-0">
                Aplikasi ini memungkinkan Anda memotong dan mengubah ukuran gambar
                langsung dari peramban tanpa mengunggah ke server terlebih dahulu.
              </p>
            </div>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="alert alert-danger shadow-sm" role="alert">
          <strong>Terjadi Kesalahan:</strong> {errorMsg}
        </div>
      )}

      {/* Form Tambah / Edit Preset (Terhubung ke POST & PATCH NestJS) */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold py-3">
              {editId
                ? `Edit Preset Resolusi (ID: ${editId})`
                : "Tambah Preset Resolusi Baru"}
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row g-3 align-items-end">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      Tujuan Penggunaan
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Misal: Banner Tokopedia"
                      value={tujuan}
                      onChange={(e) => setTujuan(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-2">
                    <label className="form-label fw-semibold">Lebar (px)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={lebar}
                      onChange={(e) => setLebar(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-2">
                    <label className="form-label fw-semibold">Tinggi (px)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={tinggi}
                      onChange={(e) => setTinggi(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-2">
                    <label className="form-label fw-semibold">Rasio</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="16:9"
                      value={rasio}
                      onChange={(e) => setRasio(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-3 d-flex gap-2">
                    <button
                      type="submit"
                      className={`btn fw-bold flex-grow-1 ${
                        editId ? "btn-warning" : "btn-success"
                      }`}
                    >
                      {editId ? "Simpan Perubahan" : "Tambah"}
                    </button>
                    {editId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn btn-outline-secondary fw-bold"
                      >
                        Batal
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Standar Resolusi */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold py-3">
              Standar Resolusi yang Disarankan
            </div>
            <div className="card-body">
              {loading ? (
                <p className="text-center text-muted my-3">
                  Memuat data preset dari server...
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover table-bordered align-middle text-center mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Tujuan Penggunaan</th>
                        <th>Lebar (px)</th>
                        <th>Tinggi (px)</th>
                        <th>Rasio Aspek</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {presets.map((item) => (
                        <tr key={item.id}>
                          <td className="fw-semibold">{item.tujuan}</td>
                          <td>{item.lebar}</td>
                          <td>{item.tinggi}</td>
                          <td>
                            <span className={`badge ${item.badge}`}>
                              {item.rasio}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex justify-content-center gap-2 flex-wrap">
                              <Link
                                to={`/editor?w=${item.lebar}&h=${item.tinggi}`}
                                className="btn btn-sm btn-primary fw-bold"
                              >
                                Pilih Ukuran
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleEditClick(item)}
                                className="btn btn-sm btn-outline-warning fw-bold"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(item.id, item.tujuan)
                                }
                                className="btn btn-sm btn-outline-danger fw-bold"
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}