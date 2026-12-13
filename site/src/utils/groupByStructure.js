export function groupByStructure(notes) {
  const groups = new Map();
  // Notes arrive oldest first. Keep the last view for each PDB code.
  for (const note of notes) {
    const code = note.linkedStructure.id;
    const count = (groups.get(code)?.count ?? 0) + 1;
    groups.set(code, { code, count, latest: note });
  }
  return Array.from(groups.values()).sort((a, b) =>
    a.code.localeCompare(b.code),
  );
}
