// Chemical.jsx
import React, { useState, useRef, useEffect } from "react";
import Draggable from "react-draggable";

function Chemical({ id, label, x, y, Zedd, onMove, onStop }) {
  const dragRef = useRef(null);
  const [z, setZ] = useState(1);
  const [tilt, setTilt] = useState(0);

  const handleDragStart = () => {
    const newZ = Zedd();
    setZ(newZ);
  };

  const handleDrag = (_, data) => {
    const factor = 0.6;
    setTilt(data.deltaX * factor);
    const rect = dragRef.current.getBoundingClientRect();
    onMove(id, label, rect);
  };

  const handleDragStop = () => {
    const rect = dragRef.current.getBoundingClientRect();
    onStop(id, label, rect);
    setTilt(0);
  };

  return (
    <Draggable
      nodeRef={dragRef}
      onStart={handleDragStart}
      onDrag={handleDrag}
      onStop={handleDragStop}
      defaultPosition={{ x, y }}
      enableUserSelectHack={true}
    >
      <div
        id={`chem-${id}`}
        ref={dragRef}
        style={{
          position: "absolute",
          zIndex: z,
          userSelect: "none",
        }}
      >
        <div
          className="bubble"
          style={{
            transform: `rotateZ(${tilt}deg)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          {label}
        </div>
      </div>
    </Draggable>
  );
}

export default Chemical;
