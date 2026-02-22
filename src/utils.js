export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'images', label: 'Images' },
  { id: 'videos', label: 'Videos' },
  { id: 'documents', label: 'Documents' },
  { id: 'others', label: 'Others' },
];

export function getCategory(type, name) {
  if (type) {
    if (type.startsWith('image/')) return 'images';
    if (type.startsWith('video/')) return 'videos';
    if (
      type.startsWith('text/') ||
      type === 'application/pdf' ||
      /^application\/(msword|vnd\.openxmlformats|vnd\.ms-)/.test(type)
    )
      return 'documents';
  }
  const ext = (name || '').split('.').pop().toLowerCase();
  const imageExt = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico'];
  const videoExt = ['mp4', 'webm', 'mov', 'avi', 'mkv'];
  const docExt = ['pdf', 'doc', 'docx', 'txt', 'rtf', 'xls', 'xlsx', 'ppt', 'pptx'];
  if (imageExt.includes(ext)) return 'images';
  if (videoExt.includes(ext)) return 'videos';
  if (docExt.includes(ext)) return 'documents';
  return 'others';
}

export function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
