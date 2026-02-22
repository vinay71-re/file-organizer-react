import { CATEGORIES, formatSize } from '../utils';
import StatsBar from './StatsBar';

function FileList({
  files,
  currentCategory,
  onCategoryChange,
  onDeleteClick,
  emptyMessage,
  fileCount,
  totalBytes,
}) {
  return (
    <section className="file-list">
      <h2>Uploaded files</h2>
      <div className="filter-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-btn ${currentCategory === cat.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <StatsBar fileCount={fileCount} totalBytes={totalBytes} />
      <ul className="file-items">
        {files.map((f) => (
          <li key={f.id} className="file-item">
            <span className="file-label">
              {f.name} ({formatSize(f.size)})
            </span>
            <button
              type="button"
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteClick(f);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      {files.length === 0 && (
        <p className="empty-msg">{emptyMessage}</p>
      )}
    </section>
  );
}

export default FileList;
