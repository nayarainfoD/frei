import React, { useState } from 'react';
import '../entrar.css'; 

export default function BuscarVisitante() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [resultados, setResultados] = useState([]);

  const handleBuscar = () => {
    const visitantesSimulados = [
      { nome: 'João Silva', agendamento: '10:00' },
      { nome: 'Maria Souza', agendamento: '11:30' },
    ];

    if (nome || telefone) {
      setResultados(visitantesSimulados);
    } else {
      setResultados([]);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-title">5ª Feira de Profissões 2025</div>
      <div className="login-subtitle">
        27 de setembro<br />
        Das 9h às 14h<br />
        Por tempo limitado!!!
      </div>

      <form className="login-form">
        <label>Nome:</label>
        <input
          className="login-input"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Telefone:</label>
        <input
          className="login-input"
          type="text"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <button className="login-button" onClick={handleBuscar} type="button">
          Buscar Visitante
        </button>
      </form>

      <table className="login-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Agendamento</th>
          </tr>
        </thead>
        <tbody>
          {resultados.length > 0 ? (
            resultados.map((item, idx) => (
              <tr key={idx}>
                <td>{item.nome}</td>
                <td>{item.agendamento}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">Nenhum visitante encontrado</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="footer-section">
        <div className="footer-card">
          <h3>Localização</h3>
          <p>Instituto Social Nossa Senhora de Fátima</p>
          <p>Av. Cel. Octaviano de Freitas Costa, 863</p>
          <p>Vila Ré - São Paulo - SP</p>
          <p>04773-000</p>
        </div>

        <div className="footer-card">
          <h3>Contato</h3>
          <p>(11) 2958-5037 - secretaria</p>
          <p>(11) 96236-6522 - WhatsApp</p>
          <p>miriamf@cdedsp.org.br</p>
          
        </div>
      </div>

      
<section style={{ textAlign: "center", padding: "20px" }}>
  <h4>INSTITUTO SOCIAL NOSSA SENHORA DE FÁTIMA</h4>
</section>

    </div>
    
  );
}
