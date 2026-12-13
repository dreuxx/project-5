import useRnaModel from "../hooks/useRnaModel";
import { normalizePdbId } from "../services/rnaModel";
import { useEffect, useState } from "react";
import useRnaStructures from "../hooks/useRnaStructures";
import StructureCard from "./StructureCard";

export default function StructureLibrary({
  selectedStructure,
  onSelectStructure,
}) {
  const [lookupId, setLookupId] = useState(null);
  const [validationError, setValidationError] = useState("");
  const [userRecords, setUserRecords] = useState([]);
  const lookup = useRnaModel(lookupId);
  useEffect(() => {
    if (!lookup.data) return;
    const record = lookup.data.entry;
    setUserRecords((current) => [
      ...current.filter((item) => item.id !== record.id),
      record,
    ]);
    onSelectStructure(record);
  }, [lookup.data, onSelectStructure]);
  function loadCode(event) {
    event.preventDefault();
    try {
      const id = normalizePdbId(search);
      setValidationError("");
      if (id === lookupId && lookup.data) onSelectStructure(lookup.data.entry);
      else if (id === lookupId && !lookup.loading) lookup.retry();
      else setLookupId(id);
    } catch (error) {
      setValidationError(error.message);
    }
  }
  const [simulateError, setSimulateError] = useState(false);
  const [search, setSearch] = useState("");
  const [maxResolution, setMaxResolution] = useState("all");
  const { data, loading, error, retry } = useRnaStructures(simulateError);
  const query = search.trim().toLowerCase();
  const collection = [
    ...data,
    ...userRecords.filter(
      (record) => !data.some((item) => item.id === record.id),
    ),
  ];
  const filtered = collection.filter(
    (structure) =>
      `${structure.id} ${structure.title}`.toLowerCase().includes(query) &&
      (maxResolution === "all" ||
        (structure.resolution !== null &&
          structure.resolution <= Number(maxResolution))),
  );

  return (
    <section
      className="section page-width"
      id="biblioteca"
      aria-labelledby="library-title"
    >
      <div className="section-heading">
        <p className="eyebrow">04 / From the archive</p>
        <h2 id="library-title">More strands, more stories.</h2>
        <p>
          Three examples from the Protein Data Bank are included. Refresh their
          details or load another RNA by code.
        </p>
      </div>
      <form className="archive-toolbar" onSubmit={loadCode}>
        <label htmlFor="structure-search">
          Search or load a PDB code
          <input
            id="structure-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="PDB code or title"
          />
        </label>
        <label htmlFor="resolution-filter">
          Resolution
          <select
            id="resolution-filter"
            value={maxResolution}
            onChange={(event) => setMaxResolution(event.target.value)}
          >
            <option value="all">All resolutions</option>
            <option value="2">2 Å or better</option>
            <option value="3">3 Å or better</option>
          </select>
        </label>
        <button type="button" onClick={retry}>
          Refresh collection
        </button>
        <button type="submit">Load PDB in viewer</button>
      </form>
      {validationError && (
        <p className="api-message" role="alert">
          {validationError}
        </p>
      )}
      {lookup.loading && (
        <p className="api-message" role="status">
          Loading RNA coordinates for {lookupId}…
        </p>
      )}
      {lookup.error && (
        <div className="api-message api-error" role="alert">
          <p>{lookup.error}</p>
          <button type="button" onClick={lookup.retry}>
            Retry PDB code
          </button>
        </div>
      )}
      {lookup.data &&
        selectedStructure?.id === lookupId &&
        !lookup.loading &&
        !lookup.error && (
          <p className="archive-count" role="status">
            {lookup.data.entry.id} is loaded.{" "}
            <a href="#explorar">Open the 3D viewer ↑</a>
          </p>
        )}
      <details className="error-demo">
        <summary>Connection check / Probar error</summary>
        <label>
          <input
            type="checkbox"
            checked={simulateError}
            onChange={(event) => setSimulateError(event.target.checked)}
          />
          Use a missing record (XXXX)
        </label>
        <p>
          This makes a real request for a missing record. Uncheck to load the
          collection again. Retry repeats the current request.
        </p>
      </details>
      <div aria-busy={loading}>
        {loading ? (
          <p className="api-message" role="status">
            Loading structures from RCSB PDB…
          </p>
        ) : null}
        {error && (
          <div className="api-message api-error" role="alert">
            <h3>We could not refresh the records.</h3>
            <p>{error} Showing included records instead.</p>
            <button type="button" onClick={retry}>
              Retry
            </button>
          </div>
        )}
        {!loading && (
          <>
            <p className="archive-count" role="status">
              {filtered.length} of {collection.length} structures
            </p>
            {filtered.length === 0 ? (
              <div className="api-message">
                <h3>No matching structures.</h3>
                <p>Try another code or remove the resolution filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setMaxResolution("all");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="structure-grid">
                {filtered.map((structure) => (
                  <StructureCard
                    key={structure.id}
                    structure={structure}
                    selected={selectedStructure?.id === structure.id}
                    onSelect={onSelectStructure}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <p className="margin-note">
        Source: RCSB PDB · Search filters the loaded records. Enter a
        four-character PDB code and press Load PDB in viewer to add another RNA
        structure.
      </p>
    </section>
  );
}
