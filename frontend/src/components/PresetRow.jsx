import { memo } from "react";
import { Link } from "react-router-dom";

const PresetRow = memo(function PresetRow({ item, onEdit, onDelete }) {
  return (
    <tr>
      <td className="fw-semibold">{item.tujuan}</td>
      <td>{item.lebar}</td>
      <td>{item.tinggi}</td>
      <td>
        <span className={`badge ${item.badge}`}>{item.rasio}</span>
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
            onClick={() => onEdit(item)}
            className="btn btn-sm btn-outline-warning fw-bold"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id, item.tujuan)}
            className="btn btn-sm btn-outline-danger fw-bold"
          >
            Hapus
          </button>
        </div>
      </td>
    </tr>
  );
});

export default PresetRow;