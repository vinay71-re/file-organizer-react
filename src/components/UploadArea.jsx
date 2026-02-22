import { useRef } from 'react';

function UploadArea({ isDragging, onDrop, onDragOver, onDragLeave, onFilesAdded }) {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileInputChange = (e) => {
    onFilesAdded(e.target.files || []);
    e.target.value = '';
  };

  return (
    <section
      className={`upload-zone ${isDragging ? 'dragover' : ''}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        onChange={handleFileInputChange}
        className="hidden-input"
        aria-label="Choose files to upload"
      />
      <p className="upload-prompt">
        Drag & drop files here or <span className="browse-link">browse</span>
      </p>
    </section>
  );
}

export default UploadArea;
