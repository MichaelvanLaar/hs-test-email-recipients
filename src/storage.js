const KEY = "sets";

export async function getSets() {
  return new Promise((resolve) => {
    chrome.storage.local.get([KEY], (result) => resolve(result[KEY] ?? []));
  });
}

export async function saveSets(sets) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [KEY]: sets }, resolve);
  });
}

// Every change reads all sets and writes them all back. Changes therefore run
// one after the other; overlapping ones would overwrite each other's result.
let changes = Promise.resolve();

function changeSets(change) {
  const result = changes.then(async () => saveSets(change(await getSets())));
  changes = result.catch(() => {});
  return result;
}

export async function createSet(name, emails = []) {
  const newSet = { id: crypto.randomUUID(), name, emails };
  await changeSets((sets) => [...sets, newSet]);
  return newSet;
}

export async function updateSet(id, patch) {
  await changeSets((sets) =>
    sets.map((s) => (s.id === id ? { ...s, ...patch } : s)),
  );
}

export async function deleteSet(id) {
  await changeSets((sets) => sets.filter((s) => s.id !== id));
}
