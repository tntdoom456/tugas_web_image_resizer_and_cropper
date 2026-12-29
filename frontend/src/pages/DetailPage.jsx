import { useState } from "react";

export default function DetailPage() {
  const [showCatatan, setShowCatatan] = useState(false);
  const [catatan, setCatatan] = useState("");
  const [daftarCatatan, setDaftarCatatan] = useState([]);

  const handleSimpanCatatan = (e) => {
    e.preventDefault();
    if (!catatan.trim()) return;
    setDaftarCatatan([
      ...daftarCatatan,
      { id: Date.now(), teks: catatan.trim() },
    ]);
    setCatatan("");
  };

  return (
    <main className="container">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
          <h4 className="mb-0 fw-bold">Ini foto.png</h4>
          <span className="badge bg-success px-3 py-2">Siap Disimpan</span>
        </div>

        <div className="card-body">
          <div className="row g-4 align-items-center">
            <div className="col-md-5 text-center">
              <div
                className="bg-light border rounded d-flex align-items-center justify-content-center p-4 text-muted"
                style={{ minHeight: "260px" }}
              >
                Pratinjau Gambar (800 x 800 px)
              </div>
            </div>

            <div className="col-md-7">
              <h5 className="fw-bold mb-3">Informasi Metadata</h5>
              <ul className="list-group mb-4">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Resolusi</span>
                  <strong>800 x 800 Piksel</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Ukuran File</span>
                  <strong>150 KB</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Dibuat Pada</span>
                  <strong>26 September 2026</strong>
                </li>
              </ul>

              <hr />

              <button
                type="button"
                onClick={() => setShowCatatan(!showCatatan)}
                className={`btn w-100 fw-bold mb-3 ${
                  showCatatan ? "btn-danger" : "btn-outline-primary"
                }`}
              >
                {showCatatan
                  ? "Sembunyikan Form Catatan"
                  : "Tampilkan Form Catatan"}
              </button>

              {showCatatan && (
                <form onSubmit={handleSimpanCatatan}>
                  <div className="mb-3">
                    <label htmlFor="catatanAdmin" className="form-label fw-bold">
                      Tambahkan Catatan Revisi
                    </label>
                    <textarea
                      className="form-control"
                      id="catatanAdmin"
                      rows="3"
                      placeholder="Tulis instruksi tambahan..."
                      value={catatan}
                      onChange={(e) => setCatatan(e.target.value)}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Simpan Log Catatan
                  </button>
                </form>
              )}

              {daftarCatatan.length > 0 && (
                <div className="mt-3">
                  <h6 className="fw-bold text-muted">Riwayat Catatan:</h6>
                  <ul className="list-group">
                    {daftarCatatan.map((item) => (
                      <li key={item.id} className="list-group-item small">
                        {item.teks}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}