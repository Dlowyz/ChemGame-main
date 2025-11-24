// App.jsx
import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import Chemical from "./components/Chemical";
import { isColliding, findReaction } from "./chemistry";

// Starter chemical bubbles with SMILES + labels
const initialChemicals = [
  { id: 1, smiles: "O=C=O",           label: "CO₂",       x:   0,  y: 0 },
  { id: 2, smiles: "[Ca+2].[O-]O",   label: "CaO",       x: 100,  y: 0 },
  { id: 3, smiles: "O",               label: "H₂O",       x: 200,  y: 0 },
  { id: 4, smiles: "[Na+].[Cl-]",     label: "NaCl",      x: 300,  y: 0 },
  { id: 5, smiles: "O=O",             label: "O₂",        x: 400,  y: 0 },
  // add more as needed
];

// Target molecule
const targetSmiles = "[Ca+2].[O-]C(=O)[O-]";
const targetLabel  = "CaCO₃";

function App() {
  const [round] = useState(1);
  const [z, setZ] = useState(1);
  const [chemicals, setChemicals] = useState(initialChemicals);

  const rectRef = useRef({});

  const MaxZ = () => {
    const next = z + 1;
    setZ(next);
    return next;
  };

  // Initialize rects for unmoved bubbles on mount
  useEffect(() => {
    initialChemicals.forEach(c => {
      const dom = document.getElementById(`chem-${c.id}`);
      if (dom) {
        const r = dom.getBoundingClientRect();
        rectRef.current[c.id] = { label: c.label, rect: r, id: c.id };
      }
    });
  }, []);

  const handleMove = (id, label, rect) => {
    rectRef.current[id] = { label, rect, id };
    // console.log("handleMove:", id, label, rect);
  };

  const handleStop = (id, label, rectRaw) => {
    if (!rectRaw) return;
    const domA = document.getElementById(`chem-${id}`);
    const rectA = domA ? domA.getBoundingClientRect() : rectRaw;
    rectRef.current[id] = { label, rect: rectA, id };
    // console.log("handleStop:", id, label, rectA);

    let found = null;
    Object.entries(rectRef.current).forEach(([otherIdStr, other]) => {
      const otherId = +otherIdStr;
      if (otherId === id) return;
      if (!other.rect) {
        const domOther = document.getElementById(`chem-${otherId}`);
        if (domOther) {
          const r2 = domOther.getBoundingClientRect();
          rectRef.current[otherId].rect = r2;
          other.rect = r2;
          // console.log("Updated otherId rect:", otherId, r2);
        } else {
          return;
        }
      }
      if (isColliding(rectA, other.rect)) {
        found = { idA: id, idB: otherId };
      }
    });

    if (!found) {
      // console.log("No collision found for id", id);
      return;
    }

    const { idA, idB } = found;
    const chemA = chemicals.find(c => c.id === idA);
    const chemB = chemicals.find(c => c.id === idB);
    if (!chemA || !chemB) return;

    const reaction = findReaction(chemA.smiles, chemB.smiles);
    if (!reaction) {
      console.log("No known reaction for", chemA.label, "+", chemB.label);
      return;
    }

    const productSmiles = reaction.products[0];
    const productLabel = reaction.label + (reaction.isWrong ? " (wrong path)" : "");

    const rectB = rectRef.current[idB].rect;
    const midX  = (rectA.left + rectB.left) / 2;
    const midY  = (rectA.top  + rectB.top ) / 2;

    combineChemicals(idA, idB, productSmiles, productLabel, midX, midY, reaction.isWrong);
  };

  const combineChemicals = (idA, idB, smiles, label, x, y, isWrong = false) => {
    setChemicals(prev => [
      ...prev.filter(c => c.id !== idA && c.id !== idB),
      { id: Date.now(), smiles, label, x, y, isWrong }
    ]);
    delete rectRef.current[idA];
    delete rectRef.current[idB];

    if (!isWrong && smiles === targetSmiles) {
      alert("YOU MADE " + targetLabel + "!");
    }
  };

  return (
    <>
      <div className="Round"><h2>Round {round}</h2></div>
      <div className="Target"><h3>Make: {targetLabel}</h3></div>
      <div className="Chemicals">
        {chemicals.map(c => (
          <Chemical
            key={c.id}
            id={c.id}
            label={c.label}
            x={c.x}
            y={c.y}
            Zedd={MaxZ}
            onMove={handleMove}
            onStop={handleStop}
          />
        ))}
      </div>
    </>
  );
}

export default App;
