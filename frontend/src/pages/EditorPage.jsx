import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Cropper from "cropperjs";
import "cropperjs/dist/cropper.css";

export default function EditorPage() {
  const [searchParams] = useSearchParams();

  // Tangkap parameter ?w=...&h=... dari URL (default 800x600)
  const [targetW, setTargetW] = useState(() => {
    const w = searchParams.get("w");
    return w !== null ? Number(w) : 800;
  });
  const [targetH, setTargetH] = useState(() => {
    const h = searchParams.get("h");
    return h !== null ? Number(h) : 600;
  });

  const [imageSrc, setImageSrc] = useState("");
  const [resultSrc, setResultSrc] = useState("");

  const imageRef = useRef(null);
  const cropperRef = useRef(null);

  // Sinkronkan ulang jika user berpindah link query param baru
  useEffect(() => {
    const w = searchParams.get("w");
    const h = searchParams.get("h");
    if (w !== null && h !== null) {
      setTargetW(Number(w));
      setTargetH(Number(h));
    }
  }, [searchParams]);

  // Inisialisasi Cropper setiap kali gambar baru dimuat
  useEffect(() => {
    if (!imageSrc || !imageRef.current) return;

    if (cropperRef.current) {
      cropperRef.current.destroy();
    }

    const ratio = targetW > 0 && targetH > 0 ? targetW / targetH : NaN;

    cropperRef.current = new Cropper(imageRef.current, {
      aspectRatio: ratio,
      viewMode: 1,
      dragMode: "move",
    });

    return () => {
      if (cropperRef.current) {
        cropperRef.current.destroy();
        cropperRef.current = null;
      }
    };
  }, [imageSrc]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setResultSrc("");
      setImageSrc(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateRatio = (e) => {
    e.preventDefault();
    if (!cropperRef.current) {
      alert("Harap pilih gambar terlebih dahulu!");
      return;
    }
    const ratio = targetW > 0 && targetH > 0 ? targetW / targetH : NaN;
    cropperRef.current.setAspectRatio(ratio);
  };

  const handleCrop = (e) => {
    e.preventDefault();
    if (!cropperRef.current) {
      alert("Gambar belum dipilih!");
      return;
    }

    const canvasOptions =
      targetW > 0 && targetH > 0 ? { width: targetW, height: targetH } : {};

    const canvas = cropperRef.current.getCroppedCanvas(canvasOptions);
    if (canvas) {
      setResultSrc(canvas.toDataURL("image/png"));
    }
  };

  const handleDownload = () => {
    if (!resultSrc) return;
    const link = document.createElement("a");
    link.download = "cropped-image.png";
    link.href = resultSrc;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="container">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold py-3">
              Langkah 1: Pengaturan
            </div>
            <div className="card-body">
              <form>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label
                      htmlFor="imageLoader"
                      className="form-label fw-semibold"
                    >
                      Pilih Gambar
                    </label>
                    <input
                      className="form-control"
                      type="file"
                      id="imageLoader"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label
                      htmlFor="targetW"
                      className="form-label fw-semibold"
                    >
                      Lebar (px) <small className="text-muted">(0 = bebas)</small>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="targetW"
                      value={targetW}
                      onChange={(e) => setTargetW(Number(e.target.value))}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label
                      htmlFor="targetH"
                      className="form-label fw-semibold"
                    >
                      Tinggi (px) <small className="text-muted">(0 = bebas)</small>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="targetH"
                      value={targetH}
                      onChange={(e) => setTargetH(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-2">
                    <button
                      type="button"
                      onClick={handleUpdateRatio}
                      className="btn btn-outline-secondary w-100 fw-bold"
                    >
                      Update Rasio Potong
                    </button>
                  </div>
                  <div className="col-md-6 mb-2">
                    <button
                      type="button"
                      onClick={handleCrop}
                      className="btn btn-primary w-100 fw-bold"
                    >
                      Proses Potong
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {imageSrc && (
        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm border-0 mb-5">
              <div className="card-header bg-white fw-bold py-3">
                Langkah 2: Pratinjau
              </div>
              <div className="card-body">
                <div className="row g-4 text-center align-items-center">
                  <div className="col-lg-7">
                    <div className="p-3 border rounded bg-white">
                      <h6 className="text-muted mb-3">
                        Gambar Asli (Area Potong)
                      </h6>
                      <img
                        ref={imageRef}
                        src={imageSrc}
                        alt="Area gambar asli"
                        className="cropper-source-img"
                      />
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div
                      className="p-3 border rounded bg-light d-flex flex-column align-items-center justify-content-center h-100"
                      style={{ minHeight: "300px" }}
                    >
                      <h6 className="text-muted mb-3">Hasil Potongan Akhir</h6>
                      {resultSrc ? (
                        <>
                          <img
                            src={resultSrc}
                            loading="lazy"
                            decoding="async"
                            className="img-fluid rounded border shadow-sm mb-3"
                            alt="Hasil potongan"
                          />
                          <button
                            type="button"
                            onClick={handleDownload}
                            className="btn btn-success fw-bold px-5"
                          >
                            Unduh Gambar
                          </button>
                        </>
                      ) : (
                        <p className="text-muted small mb-0">
                          Klik "Proses Potong" untuk melihat hasil di sini.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}