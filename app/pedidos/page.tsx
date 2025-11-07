"use client";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";

type Pedido = {
  id: number;
  modelo: string;
  lente: string;
  cor: string;
  material: string;
  tamanho: string;
  status: string;
};

// Função auxiliar para obter a cor do status
const getStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "em produção":
      return { backgroundColor: "#ffe066", color: "#664d00" };
    case "enviado":
    case "pronto para envio":
      return { backgroundColor: "#6ec1e4", color: "white" };
    case "entregue":
      return { backgroundColor: "#77dd77", color: "white" };
    default:
      return { backgroundColor: "#ccc", color: "#333" };
  }
};

export default function ListaPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [pedidoIdBusca, setPedidoIdBusca] = useState("");
  const [pedidoEncontrado, setPedidoEncontrado] = useState<Pedido | null>(null);
  const [mensagemBusca, setMensagemBusca] = useState("");
  const [loadingBusca, setLoadingBusca] = useState(false);

  // --- Lógica de Carregamento da Lista Completa (Mantida) ---

  const carregarPedidos = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3001/orders");
      setPedidos(res.data);
    } catch (err) {
      console.error("Erro ao carregar lista de pedidos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarPedidos();
  }, []);

  // --- Lógica de Rastreamento de Pedido por ID ---

  const handleRastrear = async () => {
    setPedidoEncontrado(null);
    setMensagemBusca("");
    setLoadingBusca(true);

    const idNumerico = parseInt(pedidoIdBusca.trim());

    if (isNaN(idNumerico) || idNumerico <= 0) {
      setMensagemBusca("Por favor, insira um ID de pedido válido.");
      setLoadingBusca(false);
      return;
    }

    try {
      // Endpoint para buscar um único pedido por ID
      const res = await axios.get(`http://localhost:3001/orders/${idNumerico}`);

      if (res.data && res.data.id) {
        setPedidoEncontrado(res.data);
      } else {
        setMensagemBusca(`Pedido com ID "${idNumerico}" não encontrado.`);
      }
    } catch (error) {
      console.error("Erro ao rastrear pedido:", error);
      setMensagemBusca(`Pedido com ID "${idNumerico}" não encontrado. Verifique se o ID está correto.`);
    } finally {
      setLoadingBusca(false);
    }
  };

  // --- 3. Renderização ---

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      
      {/* SEÇÃO DE RASTREAMENTO */}
      <div style={{ 
          marginBottom: "30px", 
          padding: "20px", 
          border: "1px solid #ddd", 
          borderRadius: "8px", 
          backgroundColor: "#f9f9f9"
      }}>
        <h2 style={{ marginTop: 0 }}>🔍 Rastrear Pedido Individual</h2>

        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <input
            type="number"
            placeholder="Digite o ID do pedido para rastrear"
            value={pedidoIdBusca}
            onChange={(e) => setPedidoIdBusca(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRastrear()}
            style={{
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              flexGrow: 1,
            }}
          />
          <button
            onClick={handleRastrear}
            disabled={loadingBusca}
            style={{
              padding: "10px 15px",
              border: "none",
              borderRadius: "4px",
              backgroundColor: loadingBusca ? "#ccc" : "#007bff", 
              color: "white",
              cursor: loadingBusca ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            {loadingBusca ? "Buscando..." : "Rastrear"}
          </button>
        </div>

        {/* Exibição do Resultado da Busca */}
        {mensagemBusca && (
          <p style={{ color: "#dc3545", fontWeight: "bold" }}>{mensagemBusca}</p>
        )}
        
        {pedidoEncontrado && (
          <div style={{ 
              backgroundColor: "white", 
              padding: "1rem", 
              borderRadius: "5px", 
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              borderLeft: "5px solid #007bff"
          }}>
            <p style={{ margin: 0 }}>
              **Pedido #{pedidoEncontrado.id}:** **{pedidoEncontrado.modelo}** <span
                style={{
                  ...getStatusStyle(pedidoEncontrado.status),
                  padding: "4px 8px",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  marginLeft: "10px",
                }}
              >
                {pedidoEncontrado.status}
              </span>
            </p>
            <small>Lente: {pedidoEncontrado.lente} | Cor: {pedidoEncontrado.cor}</small>
          </div>
        )}
      </div>

      <hr style={{ border: "0", borderTop: "1px solid #eee", marginBottom: "30px" }} />
      
      {/* SEÇÃO DA LISTA COMPLETA */}
      <h2 style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        Todos os Pedidos
        <button onClick={carregarPedidos} style={{ padding: "8px 15px", cursor: "pointer" }}>
          🔄 Atualizar Lista
        </button>
      </h2>
      
      {loading ? (
        <p>Carregando pedidos...</p>
      ) : pedidos.length === 0 ? (
        <p>Nenhum pedido encontrado.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {pedidos.map((p) => (
            <li
              key={p.id}
              style={{
                backgroundColor: "white",
                padding: "1rem",
                marginBottom: "1rem",
                borderRadius: "10px",
                boxShadow: "0 0 5px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>{p.modelo}</strong> 
                <span
                  style={{
                    ...getStatusStyle(p.status),
                    padding: "6px 12px",
                    borderRadius: "12px",
                    fontWeight: "bold",
                    fontSize: "0.9rem",
                  }}
                >
                  {p.status}
                </span>
              </div>
              <small>ID: {p.id} | {p.lente}, {p.cor}, {p.material}, {p.tamanho}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}