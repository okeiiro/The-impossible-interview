// LOADING BAR: a simple blue bar with rounded edges.
//   progress : 0 to 1 (how much is loaded)
// Shown by the first menu scene instead of its Start button until everything is loaded.
// Colours and size live in styles.css (.loading-bar and .loading-bar-fill).
export default function LoadingBar({ progress }) {
  const pct = Math.round(progress * 100);   // 0 to 100, used for the width and for screen readers
  return (
    <div
      className="loading-bar"
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <div className="loading-bar-fill" style={{ width: pct + "%" }} />
    </div>
  );
}
