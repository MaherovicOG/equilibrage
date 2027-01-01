"use client";

import { useState } from "react";
import { sum, waterFill, INITIAL_GROUPS } from "./lib/balance";

export default function Page() {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [adds, setAdds] = useState({ g1: 0, g2: 0, g3: 0 });

  function handleAddChange(key, raw) {
    const n = Math.max(0, parseInt(raw, 10) || 0);
    setAdds((prev) => ({ ...prev, [key]: n }));
  }

  function handleCellChange(key, idx, raw) {
    const n = parseFloat(raw.replace(",", "."));
    setGroups((prev) =>
      prev.map((g) =>
        g.key !== key
          ? g
          : {
              ...g,
              values: g.values.map((v, i) => (i === idx ? (isNaN(n) ? 0 : n) : v)),
            }
      )
    );
  }

  function applyGroup(key) {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.key !== key) return g;
        const additions = waterFill(g.values, adds[key]);
        return { ...g, values: g.values.map((v, i) => v + additions[i]) };
      })
    );
    setAdds((prev) => ({ ...prev, [key]: 0 }));
  }

  const additionsByGroup = {};
  groups.forEach((g) => {
    additionsByGroup[g.key] = waterFill(g.values, adds[g.key]);
  });

  let grandBefore = 0;
  let grandAfter = 0;
  let grandAdded = 0;
  groups.forEach((g) => {
    const add = additionsByGroup[g.key];
    const before = sum(g.values);
    grandBefore += before;
    grandAfter += before + sum(add);
    grandAdded += adds[g.key];
  });

  return (
    <div className="wrap">
      <header>
        <h1>Répartition équilibrée par groupe</h1>
        <p>
          Entrez le nombre de personnes à ajouter pour chaque groupe, séparément. Ce
          nombre est réparti bureau par bureau, à l'intérieur de ce même groupe, pour
          que tous ses bureaux arrivent au même niveau — toujours en ajoutant, jamais
          en retirant.
        </p>
      </header>

      <div className="groups">
        {groups.map((g) => {
          const additions = additionsByGroup[g.key];
          const before = sum(g.values);
          const after = before + sum(additions);
          return (
            <div className={`card ${g.className}`} key={g.key}>
              <h2>{g.label}</h2>
              <p className="sub">
                Bureaux {g.start}–{g.start + g.values.length - 1} · {g.values.length}{" "}
                bureaux
              </p>

              <div className="add-field">
                <label htmlFor={`add-${g.key}`}>Nombre à ajouter à ce groupe</label>
                <input
                  id={`add-${g.key}`}
                  type="number"
                  min="0"
                  step="1"
                  value={adds[g.key]}
                  onChange={(e) => handleAddChange(g.key, e.target.value)}
                />
              </div>

              <div className="offices">
                <table>
                  <thead>
                    <tr>
                      <th>Bureau</th>
                      <th>Actuel</th>
                      <th>À ajouter</th>
                      <th>Nouveau</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.values.map((v, idx) => {
                      const a = additions[idx];
                      return (
                        <tr key={idx}>
                          <td>{g.start + idx}</td>
                          <td className="current-col">
                            <input
                              type="text"
                              inputMode="numeric"
                              value={v}
                              onChange={(e) =>
                                handleCellChange(g.key, idx, e.target.value)
                              }
                            />
                          </td>
                          <td className="add-col">{a > 0 ? `+${a}` : "0"}</td>
                          <td className="new-col">{v + a}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="stat-row">
                <span className="label">Total actuel</span>
                <span className="value">{before}</span>
              </div>
              <div className="stat-row">
                <span className="label">Total après ajout</span>
                <span className="value">{after}</span>
              </div>

              <div className="apply-row">
                <button onClick={() => applyGroup(g.key)}>
                  Appliquer dans ce tableau
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grand-total">
        <div className="item">
          <div className="k">Total actuel (3 groupes)</div>
          <div className="v">{grandBefore}</div>
        </div>
        <div className="item">
          <div className="k">Personnes ajoutées</div>
          <div className="v">+{grandAdded}</div>
        </div>
        <div className="item">
          <div className="k">Total après répartition</div>
          <div className="v">{grandAfter}</div>
        </div>
      </div>

      <footer>
        Modifiez une capacité directement dans un tableau pour la corriger — tout se
        recalcule aussitôt. « Appliquer » inscrit les nouvelles valeurs dans le tableau
        du groupe.
      </footer>
    </div>
  );
}
