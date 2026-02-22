import { useState, useEffect, useCallback } from 'react';
import './App.css';
import { getCategory } from './utils';
import UploadArea from './components/UploadArea';
import FileList from './components/FileList';
import DeleteModal from './components/DeleteModal';

const STORAGE_KEY = 'fileOrganizerFiles';

function loadFilesFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((f, i) => ({
      id: f.id || `legacy-${i}-${Math.random().toString(36).slice(2)}`,
      name: typeof f.name === 'string' ? f.name : '',
      size: typeof f.size === 'number' && f.size >= 0 ? f.size : 0,
      type: typeof f.type === 'string' ? f.type : '',
    }));
  } catch {
    return [];
  }
}

function serializeFile(f) {
  return {
    id: f.id,
    name: f.name,
    size: f.size,
    type: f.type || '',
  };
}

function App() {
  const [files, setFiles] = useState(loadFilesFromStorage);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentCategory, setCurrentCategory] = useState('all');
  const [isDragging, setIsDragging] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);

  useEffect(() => {
    const serializable = files.map(serializeFile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  }, [files]);

  const addFiles = useCallback((fileList) => {
    if (!fileList?.length) return;
    const newEntries = Array.from(fileList).map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: file.name,
      size: file.size,
      type: file.type || '',
    }));
    setFiles((prev) => [...prev, ...newEntries]);
  }, []);

  const removeFile = useCallback((fileObj) => {
    setFiles((prev) => prev.filter((f) => f !== fileObj));
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (fileToDelete) {
      removeFile(fileToDelete);
      setFileToDelete(null);
    }
  }, [fileToDelete, removeFile]);

  const filteredList = files
    .filter((f) =>
      currentCategory === 'all' ? true : getCategory(f.type, f.name) === currentCategory
    )
    .filter((f) =>
      searchTerm.trim()
        ? f.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
        : true
    );

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const emptyMessage =
    files.length === 0
      ? 'No files uploaded yet.'
      : 'No matching files found.';

  return (
    <div className="app">
      <header className="header">
        <h1>File Organizer</h1>
        <div className="search-wrap">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            autoComplete="off"
          />
        </div>
      </header>

      <main className="main">
        <UploadArea
          isDragging={isDragging}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onFilesAdded={addFiles}
        />

        <FileList
          files={filteredList}
          currentCategory={currentCategory}
          onCategoryChange={setCurrentCategory}
          onDeleteClick={setFileToDelete}
          emptyMessage={emptyMessage}
          fileCount={files.length}
          totalBytes={totalBytes}
        />
      </main>

      <DeleteModal
        isOpen={fileToDelete !== null}
        fileName={fileToDelete?.name ?? ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setFileToDelete(null)}
      />
    </div>
  );
}

export default App;
