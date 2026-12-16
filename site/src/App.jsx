import { useCallback, useState } from "react";
import useSession from "./hooks/useSession";
import StructureLibrary from "./components/StructureLibrary";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MolecularLab from "./components/MolecularLab";
import Essentials from "./components/Essentials";
import RnaTypes from "./components/RnaTypes";
import Sources from "./components/Sources";
import Footer from "./components/Footer";

export default function App() {
  const account = useSession();
  // No key here: signing in must keep the view the visitor prepared.
  // The notebook resets itself per account (MyNotes has key={user.id}).
  return <Workspace account={account} />;
}

function Workspace({ account }) {
  const [selectedStructure, setSelectedStructure] = useState(null);
  const selectStructure = useCallback((structure) => {
    setSelectedStructure(structure);
    const heading = document.getElementById("explorar-titulo");
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  return (
    <>
      <a className="skip-link" href="#contenido">
        Skip to content
      </a>
      <Header signedIn={!!account.session} />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <div className="reading-strip page-width">
          <p>
            <span className="eyebrow">The starting idea</span> Sequence matters.{" "}
            <em>So does shape.</em>
          </p>
          <span className="strip-mark" aria-hidden="true">
            A — U &nbsp; G — C
          </span>
        </div>
        <MolecularLab
          account={account}
          selectedStructure={selectedStructure}
          onSelectStructure={selectStructure}
        />
        <Essentials />
        <RnaTypes />
        <StructureLibrary
          selectedStructure={selectedStructure}
          onSelectStructure={selectStructure}
        />
        <Sources />
      </main>
      <Footer />
    </>
  );
}
