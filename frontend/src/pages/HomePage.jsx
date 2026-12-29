import { Link } from "react-router-dom";
import { initialResolusiData } from "../data/resolusiData";

export default function HomePage() {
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

      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold py-3">
              Standar Resolusi yang Disarankan
            </div>
            <div className="card-body">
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
                    {initialResolusiData.map((item) => (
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
                          <Link
                            to={`/editor?w=${item.lebar}&h=${item.tinggi}`}
                            className="btn btn-sm btn-primary fw-bold"
                          >
                            Pilih Ukuran
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}