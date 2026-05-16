import React from 'react';

function FormularioVenta({ alConfirmar }) {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <h1>Fit Project — Portal de Ventas</h1>
      <p>Módulo de Adquisición de Tickets para Sorteos de Gimnasios Modulares</p>
      <hr />
      <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #333', borderRadius: '8px', maxWidth: '400px', backgroundColor: '#f9f9f9' }}>
        <h3>Ticket Sorteo Contenedor Modular</h3>
        <p><strong>Precio unitario:</strong> $25.000</p>
        <button 
          onClick={alConfirmar} 
          style={{ background: '#28a745', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}
        >
          Confirmar Pago e Ir a BFF
        </button>
      </div>
    </div>
  );
}

function App() {
  const ejecutarCompra = () => {
    fetch('http://localhost:8081/api/bff/sales',{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: "user-vania-123", projectId: "contenedor-fit-01", amount: 25000.0, status: "PENDING" })
    })
    .then(res => res.json())
    .then(data => alert("¡Petición procesada de forma vertical exitosamente!"))
    .catch(err => alert("Conexión simulada con el BFF de Ventas"));
  };

  return <FormularioVenta alConfirmar={ejecutarCompra} />;
}

export default App;