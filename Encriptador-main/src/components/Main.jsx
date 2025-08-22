// src/pages/Main.jsx
import React, { useEffect, useState } from "react";
import { enc, dec } from "../encryptor";
import "../css/Home.css";

const API = process.env.REACT_APP_API || "https://itunes-tribal-actors-dietary.trycloudflare.com";

function Main() {
  const [palabra, setPalabra] = useState("");
  const [indice, setIndice] = useState(0);
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      fetch(`${API}/respuestas`)
        .then(r => r.json())
        .then(data => setResultados(data))
        .catch(() => {});
    };
    fetchData();
    const t = setInterval(fetchData, 2000);
    return () => clearInterval(t);
  }, []);

  const encriptar = async () => {
    const encriptado = enc(Number(indice), palabra);
    const nuevo = { texto: encriptado, fecha: Date.now() };
    setResultados(prev => [...prev, nuevo]);
    await fetch(`${API}/respuestas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo)
    });
  };

  const pedirDesencriptado = (texto) => {
    const n = Number(prompt("Índice para desencriptar:"));
    if (isNaN(n)) return;
    alert("Mensaje desencriptado: "+dec(n, texto));
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Ingrese el texto a encriptar"
        value={palabra}
        onChange={(e) => setPalabra(e.target.value)}
      />
      <br/><br/>
      <input
        type="number"
        placeholder="Cantidad de saltos"
        value={indice}
        onChange={(e) => setIndice(e.target.value)}
      />
      <br/><br/>
      <button onClick={encriptar}>Encriptar</button>
      <br/><br/>
      Historial de mensajes:
      <br/><br/>
      <ul>
        {resultados.map((item, index) => (
          <li key={index}>
            {item.texto}{" "}
            <button onClick={() => pedirDesencriptado(item.texto)}>Desencriptar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Main;
