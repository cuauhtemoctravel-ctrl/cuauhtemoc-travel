import { useState, useEffect } from "react";

export default function Admin() {
  const [paquetes, setPaquetes] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("paquetes")) || [];
    setPaquetes(data);
  }, []);

  const guardar = () => {
    const nuevos = [...paquetes, { titulo, precio }];
    setPaquetes(nuevos);
    localStorage.setItem("paquetes", JSON.stringify(nuevos));
    setTitulo("");
    setPrecio("");
  };

  const eliminar = (i) => {
    const nuevos = paquetes.filter((_, index) => index !== i);
    setPaquetes(nuevos);
    localStorage.setItem("paquetes", JSON.stringify(nuevos));
  };

  return (
    <div style={{padding:20}}>
      <h2>Panel Admin</h2>

      <input
        placeholder="Titulo"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <input
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button onClick={guardar}>Agregar</button>

      <ul>
        {paquetes.map((p, i) => (
          <li key={i}>
            {p.titulo} - ${p.precio}
            <button onClick={() => eliminar(i)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}