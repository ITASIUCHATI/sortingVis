export default function Dashboard({ metrics }) {
  return (
    <div className="dashboard">
      <p>Comparisons: {metrics.comparisons}</p>
      <p>Swaps: {metrics.swaps}</p>
      <p>Array Accesses: {metrics.accesses}</p>
    </div>
  );
}