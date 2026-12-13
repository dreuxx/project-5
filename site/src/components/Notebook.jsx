import useObservations from "../hooks/useObservations";
import { SignIn, SignOut } from "./Account";
import ObservationForm from "./ObservationForm";
import ObservationList from "./ObservationList";
import MyStructures from "./MyStructures";
import "./notebook.css";

function MyNotes({ userId, view, ready, onRestore }) {
  const { notes, busy, loaded, change, reload, error } =
    useObservations(userId);
  return (
    <>
      {busy && <p role="status">Updating your notebook…</p>}
      {error && (
        <p className="connection" role="alert">
          {error}{" "}
          <button className="quiet" onClick={reload} disabled={busy}>
            Reload notes
          </button>
        </p>
      )}
      {loaded && notes.length > 0 && (
        <MyStructures notes={notes} onRestore={onRestore} />
      )}
      <div className="notebook-grid">
        <ObservationForm
          rotation={view.rotation}
          highlighted={view.highlighted}
          viewerId={view.pdb_code}
          chainId={view.chain_id}
          disabled={!loaded || busy || !ready}
          onSave={(note) => change("POST", null, { ...view, note })}
        />
        {loaded && (
          <ObservationList
            observations={notes}
            onRestore={onRestore}
            busy={busy}
            onEdit={(id, note) => change("PATCH", id, { note })}
            onRemove={(id) => change("DELETE", id)}
          />
        )}
      </div>
    </>
  );
}

export default function Notebook({ account, view, ready, onRestore }) {
  const user = account.session?.user;
  return (
    <section
      className="section page-width"
      id="notebook"
      aria-labelledby="book-title"
    >
      <div className={user ? "private-heading" : "visitor"}>
        <div className="book-copy">
          <p className="eyebrow">Personal field notes</p>
          <h2 id="book-title">My notebook.</h2>
          {user ? (
            <SignOut email={user.email} />
          ) : (
            <p>
              Sign in to save observations and reopen a molecule at the same
              angle. Only you can read your notes.
            </p>
          )}
          <a className="text-link" href="#explorar">
            Return to the viewer
          </a>
        </div>
        {account.loading ? (
          <p role="status">Opening your notebook…</p>
        ) : (
          !user && <SignIn error={account.error} />
        )}
      </div>
      {user && (
        <MyNotes
          key={user.id}
          userId={user.id}
          view={view}
          ready={ready}
          onRestore={onRestore}
        />
      )}
    </section>
  );
}
