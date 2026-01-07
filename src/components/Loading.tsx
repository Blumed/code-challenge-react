import "@components/styles/Loading.css";

export function Loading() {
  return (
    <output aria-label="Loading" className="loading">
      <div className="loading-spinner" />
      <span>Loading...</span>
    </output>
  );
}
