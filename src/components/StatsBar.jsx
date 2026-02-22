import { formatSize } from '../utils';

function StatsBar({ fileCount, totalBytes }) {
  return (
    <div className="stats-dashboard">
      <span className="stat">
        {fileCount === 1 ? '1 file' : `${fileCount} files`}
      </span>
      <span className="stat">{formatSize(totalBytes)}</span>
    </div>
  );
}

export default StatsBar;
