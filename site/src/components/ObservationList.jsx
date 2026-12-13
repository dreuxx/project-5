import { useRef, useState } from "react";

export default function ObservationList({
  observations,
  onRemove,
  onRestore,
  onEdit,
  busy,
}) {
  const [filter, setFilter] = useState("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const heading = useRef(null);
  const structures = new Set(
    observations.map((note) => note.linkedStructure.id),
  ).size;
  const query = search.trim().toLowerCase();
  const filtered = observations.filter(
    (observation) =>
      (filter === "all" || observation.highlighted) &&
      [observation.linkedStructure.id, observation.text]
        .join(" ")
        .toLowerCase()
        .includes(query),
  );
  const visible = newestFirst ? [...filtered].reverse() : filtered;

  async function removeNote(id) {
    if (!(await onRemove(id))) return;
    setAnnouncement("Observation removed.");
    setConfirmId(null);
    heading.current?.focus();
  }

  function restoreView(observation) {
    onRestore(observation);
    setAnnouncement(`View restored to ${observation.rotation} degrees.`);
  }

  return (
    <div className="saved-notes">
      <p className="eyebrow">The notebook</p>
      <h3 ref={heading} tabIndex={-1}>
        Saved observations{" "}
        <span className="note-total">{observations.length}</span>
      </h3>
      <p className="session-note">
        Private · {structures} {structures === 1 ? "structure" : "structures"}{" "}
        in this collection.
      </p>
      {observations.length > 0 && (
        <div className="note-toolbar">
          <label className="note-search">
            Search my observations
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="PDB code or words in your notes"
            />
          </label>
          <label htmlFor="note-filter">
            Show
            <select
              id="note-filter"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="all">All observations</option>
              <option value="highlighted">Anticodon highlighted</option>
            </select>
          </label>
          <button type="button" onClick={() => setNewestFirst(!newestFirst)}>
            {newestFirst ? "Newest first" : "Oldest first"}
          </button>
        </div>
      )}
      {visible.length === 0 ? (
        <p className="empty-notes">
          {observations.length === 0
            ? "Nothing saved yet. Rotate the molecule and write your first observation."
            : "No matching observations. Clear the search or change the filter."}
        </p>
      ) : (
        <ul className="observation-list">
          {visible.map((observation) => (
            <li key={observation.id}>
              <p className="saved-view">
                {observation.rotation}° ·{" "}
                {observation.highlighted
                  ? "anticodon highlighted"
                  : "whole strand"}
              </p>
              <p className="saved-view">
                {observation.linkedStructure.id} · Chain {observation.chainId} ·{" "}
                <time dateTime={observation.date}>
                  {new Date(observation.date).toLocaleDateString("en-US", {
                    dateStyle: "medium",
                  })}
                </time>
              </p>
              {editing === observation.id ? (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (await onEdit(observation.id, draft)) {
                      setEditing(null);
                      setAnnouncement("Observation updated.");
                    }
                  }}
                >
                  <label>
                    Edit observation{" "}
                    <textarea
                      value={draft}
                      disabled={busy}
                      maxLength={240}
                      required
                      onChange={(e) => setDraft(e.target.value)}
                    />
                  </label>
                  <button disabled={busy || !draft.trim()}>Save changes</button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setEditing(null)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <p className="saved-text">{observation.text}</p>
              )}
              {editing !== observation.id && confirmId !== observation.id && (
                <div className="note-actions">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setConfirmId(null);
                      setDraft(observation.text);
                      setEditing(observation.id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => restoreView(observation)}
                  >
                    Restore view
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setConfirmId(observation.id)}
                  >
                    Remove
                  </button>
                </div>
              )}
              {confirmId === observation.id && (
                <div
                  className="note-actions"
                  role="group"
                  aria-label="Confirm removal"
                >
                  <span>Delete this note?</span>
                  <button type="button" onClick={() => setConfirmId(null)}>
                    Keep it
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => removeNote(observation.id)}
                  >
                    Delete note
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="form-feedback" role="status">
        {announcement}
      </p>
    </div>
  );
}
