import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import PresetRow from "../components/PresetRow";
import { useDebounce } from "../hooks/useDebounce";
import { API_BASE_URL, getAuthHeaders, getToken } from "../utils/auth";
import {
  calculateAspectRatio,
  filterPresets,
  validatePresetInput,
} from "../utils/presetUtils";

const API_URL = `${API_BASE_URL}/presets`;
const ITEMS_PER_PAGE = 5;

export default function HomePage({ user, onLogout }) {
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // State form Tambah / Edit
  const [editId, setEditId] = useState(null);
  const [tujuan, setTujuan] = useState("");
  const [lebar, setLebar] = useState(800);
  const [tinggi, setTinggi] = useState(600);
  const [rasio, setRasio] = useState("4:3");
  const [badge, setBadge] = useState("bg-primary");

  // State pencarian (debounced), filter rasio, dan pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [ratioFilter, setRatioFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const fetchPresets = useCallback(async () => {
    if (!getToken()) return;
    try {
      setLoading(true);
      setErrorMsg("");
      const res = await fetch(API_URL, {
        headers: getAuthHeaders(),
      });

      if (res.status === 401) {
        onLogout();
        return;
      }

      if (!res.ok) throw new Error("Gagal memuat data dari server NestJS");
      const data = await res.json();
      setPresets(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }, [onLogout]);

  useEffect(() => {
    if (user) {
      fetchPresets();
    } else {
      setPresets([]);
    }
  }, [user, fetchPresets]);

  // Reset ke halaman 1 ketika hasil pencarian/filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, ratioFilter]);

  // Memoize daftar opsi rasio unik
  const availableRatios = useMemo(() => {
    const unique = new Set(presets.map((p) => p.rasio));
    return ["ALL", ...Array.from(unique)];
  }, [presets]);

  // Memoize hasil filtering dengan input debounced
  const filteredPresets = useMemo(
    () => filterPresets(presets, debouncedSearch, ratioFilter),
    [presets, debouncedSearch, ratioFilter],
  );

  // Memoize pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredPresets.length / ITEMS_PER_PAGE),
  );

  const paginatedPresets = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPresets.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPresets, currentPage]);

  const resetForm = useCallback(() => {
    setEditId(null);
    setTujuan("");
    setLebar(800);
    setTinggi(600);
    setRasio("4:3");
    setBadge("bg-primary");
  }, []);

  const handleDimensiChange = (newW, newH) => {
    setLebar(newW);
    setTinggi(newH);
    const autoRatio = calculateAspectRatio(newW, newH);
    if (autoRatio !== "Tidak Valid") {
      setRasio(autoRatio);
    }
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

    // Validasi sisi klien menggunakan fungsi murni yang sudah diuji Vitest
    const check = validatePresetInput(payload);
    if (!check.valid) {
      setErrorMsg(check.errors.join(". "));
      return;
    }

    try {
      const url = editId ? `${API_URL}/${editId}` : API_URL;
      const method = editId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        onLogout();
        return;
      }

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

  const handleEditClick = useCallback((item) => {
    setEditId(item.id);
    setTujuan(item.tujuan);
    setLebar(item.lebar);
    setTinggi(item.tinggi);
    setRasio(item.rasio);
    setBadge(item.badge);
  }, []);

  const handleDelete = useCallback(
    async (id, namaTujuan) => {
      if (!window.confirm(`Hapus preset "${namaTujuan}"?`)) return;
      try {
        setErrorMsg("");
        const res = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
          headers: getAuthHeaders(),
        });

        if (res.status === 401) {
          onLogout();
          return;
        }

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Gagal menghapus preset");
        }
        setEditId((prev) => (prev === id ? null : prev));
        fetchPresets();
      } catch (err) {
        setErrorMsg(err.message);
      }
    },
    [fetchPresets, onLogout],
  );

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
                langsung dari peramban serta menyimpan standar preset resolusi ke server.
              </p>
            </div>
          </div>
        </div>
      </div>

      {!user ? (
        <div className="card shadow-sm border-0 text-center p-5">
          <h4 className="fw-bold mb-2">Akses Terbatas (Endpoint Privat)</h4>
          <p className="text-muted mb-4">
            Silakan masuk terlebih dahulu agar aplikasi dapat melampirkan token JWT
            untuk mengelola daftar preset resolusi dari server.
          </p>
          <div className="d-flex justify-content-center gap-2">
            <Link to="/login" className="btn btn-primary fw-bold px-4">
              Masuk Sekarang
            </Link>
            <Link to="/register" className="btn btn-outline-primary fw-bold px-4">
              Daftar Akun
            </Link>
          </div>
        </div>
      ) : (
        <>
          {errorMsg && (
            <div className="alert alert-danger shadow-sm" role="alert">
              <strong>Terjadi Kesalahan:</strong> {errorMsg}
            </div>
          )}

          {/* Form Tambah / Edit Preset */}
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
                          onChange={(e) =>
                            handleDimensiChange(e.target.value, tinggi)
                          }
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        <label className="form-label fw-semibold">Tinggi (px)</label>
                        <input
                          type="number"
                          className="form-control"
                          value={tinggi}
                          onChange={(e) =>
                            handleDimensiChange(lebar, e.target.value)
                          }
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

          {/* Tabel Standar Resolusi + Pencarian Debounced + Pagination */}
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <span className="fw-bold">
                    Standar Resolusi yang Disarankan ({filteredPresets.length})
                  </span>
                  <div className="d-flex gap-2 flex-wrap">
                    <input
                      type="search"
                      className="form-control form-control-sm"
                      style={{ width: "220px" }}
                      placeholder="Cari tujuan atau rasio..."
                      aria-label="Cari preset resolusi"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select
                      className="form-select form-select-sm"
                      style={{ width: "130px" }}
                      aria-label="Filter rasio"
                      value={ratioFilter}
                      onChange={(e) => setRatioFilter(e.target.value)}
                    >
                      {availableRatios.map((r) => (
                        <option key={r} value={r}>
                          {r === "ALL" ? "Semua Rasio" : `Rasio ${r}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="card-body">
                  {loading ? (
                    <p className="text-center text-muted my-3">
                      Memuat data preset dari server...
                    </p>
                  ) : paginatedPresets.length === 0 ? (
                    <p className="text-center text-muted my-3">
                      Tidak ada preset yang cocok dengan pencarian.
                    </p>
                  ) : (
                    <>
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
                            {paginatedPresets.map((item) => (
                              <PresetRow
                                key={item.id}
                                item={item}
                                onEdit={handleEditClick}
                                onDelete={handleDelete}
                              />
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Kontrol Pagination */}
                      {totalPages > 1 && (
                        <nav
                          aria-label="Navigasi halaman preset"
                          className="d-flex justify-content-between align-items-center mt-3"
                        >
                          <small className="text-muted">
                            Halaman {currentPage} dari {totalPages}
                          </small>
                          <div className="btn-group btn-group-sm">
                            <button
                              type="button"
                              className="btn btn-outline-primary"
                              disabled={currentPage === 1}
                              onClick={() => setCurrentPage((p) => p - 1)}
                            >
                              Sebelumnya
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-primary"
                              disabled={currentPage === totalPages}
                              onClick={() => setCurrentPage((p) => p + 1)}
                            >
                              Berikutnya
                            </button>
                          </div>
                        </nav>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}