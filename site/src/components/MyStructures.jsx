import { groupByStructure } from "../utils/groupByStructure";

export default function MyStructures({ notes, onRestore }) {
  const groups = groupByStructure(notes);
  return (
    <details className="my-structures">
      <summary>My structures ({groups.length})</summary>
      <p>Open the most recent view you saved for each molecule.</p>
      <ul>
        {groups.map(({ code, count, latest }) => (
          <li key={code}>
            <div>
              <strong>{code}</strong> · {count} {count === 1 ? "note" : "notes"}
              <p>
                Chain {latest.chainId} · {latest.rotation}°
              </p>
            </div>
            <button
              className="quiet"
              type="button"
              onClick={() => onRestore(latest)}
              aria-label={"Restore last view of " + code}
            >
              Restore last view
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
