import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  // 1. Cargar usuarios desde el Backend (Java)
  const cargarUsuarios = async () => {
    try {
      const res = await axios.get('http://localhost:8080/usuarios');
      setUsuarios(res.data);
    } catch (error) {
      console.error("Error al conectar con el Backend:", error);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // 2. Registrar un nuevo usuario
  const registrarUsuario = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8080/usuarios', { nombre, correo });
    setNombre('');
    setCorreo('');
    cargarUsuarios(); // Recargar la lista
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>SG Ambiental - Registro de Usuarios</h1>
      
      <form onSubmit={registrarUsuario}>
        <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <input placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
        <button type="submit">Registrar</button>
      </form>

      <table border="1" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.correo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
