import { useState } from "react";
import "./ArbolLuces.css";

const luces = [
  { top: "18%", left: "50%" },
  { top: "32%", left: "40%" },
  { top: "32%", left: "60%" },
  { top: "47%", left: "30%" },
  { top: "47%", left: "50%" },
  { top: "47%", left: "70%" },
  { top: "63%", left: "20%" },
  { top: "63%", left: "40%" },
  { top: "63%", left: "60%" },
  { top: "63%", left: "80%" },
];

const colores = ["roja", "amarilla", "azul"];

export default function ArbolLuces() {
  const [encendidas, setEncendidas] = useState(false);

  return (
    <div className="contenedor-arbol">
      <div className="arbol">
        <div className="copa"></div>
        <div className="tronco"></div>
        {luces.map((posicion, i) => (
          <span
            key={i}
            className={`luz ${colores[i % 3]} ${encendidas ? "encendida" : ""}`}
            style={posicion}
          ></span>
        ))}
      </div>
      <button onClick={() => setEncendidas(!encendidas)}>
        {encendidas ? "Apagar luces" : "Encender luces"}
      </button>
    </div>
  );
}