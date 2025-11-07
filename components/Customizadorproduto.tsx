"use client";
import { useState } from "react";
import axios from "axios";

// Definição do tipo de pedido esperado, incluindo o novo campo
type PedidoResponse = {
  id: number;
  status: string;
  modelo: string;
  lente: string;
  cor: string;
  material: string;
  tamanho: string;
  // O backend deve retornar um campo 'codigoRastreio' ou similar
  codigoRastreio?: string; 
};

export default function CustomizadorProduto() {
  const [form, setForm] = useState({
    modelo: "",
    lente: "",
    cor: "",
    material: "",
    tamanho: "",
  });
  const [status, setStatus] = useState("");
  // Tipando o estado do pedido para incluir o código de rastreio
  const [pedido, setPedido] = useState<PedidoResponse | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviarPedido = async () => {
    // Validação básica para garantir que todos os campos foram selecionados
    const valoresForm = Object.values(form);
    if (valoresForm.some(val => val === "")) {
        setStatus("⚠️ Por favor, selecione todas as opções antes de enviar.");
        return;
    }

    try {
      setStatus("Enviando pedido...");
      // O backend em http://localhost:3001/orders precisa retornar o 'codigoRastreio'
      const res = await axios.post("http://localhost:3001/orders", {
          ...form,
          // Adicionando um status inicial, caso o backend não defina
          status: "Em produção" 
      }); 
      
      setPedido(res.data as PedidoResponse);
      setStatus("✅ Pedido enviado com sucesso! Anote o código de rastreamento.");
    } catch (err) {
      console.error("Erro no envio:", err);
      setStatus("❌ Erro ao enviar pedido. Verifique o console.");
    }
  };

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      width: "55%",
      display: "flex",
      justifyContent: "center",
      flexDirection: "column",
      alignItems: "center",
    }}>
      <div style={{
        width: "70%",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center"
      }}
      >
        <h3>Selecione as opções abaixo:</h3>
        <p style={{ color: "#6c757d", fontSize: "1rem" }}>Confirme com o cliente antes de finalizar pedido!</p>

        <label style={{ marginTop: "10px", fontWeight: "bold" }}>Modelo:</label>
        <select style={selectStyle} name="modelo" onChange={handleChange} value={form.modelo}>
          <option value="">Selecione</option>
          <option value="Aviador">Aviador</option>
          <option value="Redondo">Redondo</option>
          <option value="Quadrado">Quadrado</option>
        </select>

        <label style={{ marginTop: "10px", fontWeight: "bold" }}>Lente:</label>
        <select style={selectStyle} name="lente" onChange={handleChange} value={form.lente}>
          <option value="">Selecione</option>
          <option value="Transparente">Transparente</option>
          <option value="Escura">Escura</option>
          <option value="Fotocromática">Fotocromática</option>
        </select>

        <label style={{ marginTop: "10px", fontWeight: "bold" }}>Cor:</label>
        <select style={selectStyle} name="cor" onChange={handleChange} value={form.cor}>
          <option value="">Selecione</option>
          <option value="Preto">Preto</option>
          <option value="Dourado">Dourado</option>
          <option value="Prata">Prata</option>
        </select>

        <label style={{ marginTop: "10px", fontWeight: "bold" }}>Material:</label>
        <select style={selectStyle} name="material" onChange={handleChange} value={form.material}>
          <option value="">Selecione</option>
          <option value="Metal">Metal</option>
          <option value="Plástico">Plástico</option>
          <option value="Titanium">Titanium</option>
        </select>

        <label style={{ marginTop: "10px", fontWeight: "bold" }}>Tamanho:</label>
        <select style={selectStyle} name="tamanho" onChange={handleChange} value={form.tamanho}>
          <option value="">Selecione</option>
          <option value="Pequeno">Pequeno (P) - 48mm</option>
          <option value="Medio">Médio (M) - 52mm</option> 
          <option value="Grande">Grande (G) - 56mm</option> 
        </select>

        <button 
            onClick={enviarPedido} 
            style={{ 
                marginTop: "1.5rem", 
                width: "100%", 
                padding: "10px",
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "5px",
                fontWeight: "bold",
                cursor: "pointer"
            }}
        >
          Enviar Pedido
        </button>

        <p style={{ marginTop: "1rem", color: status.startsWith("✅") ? "#10b981" : status.startsWith("⚠️") ? "#f59e0b" : status.startsWith("❌") ? "#ef4444" : "#2563eb", textAlign: "center", fontWeight: "bold" }}>{status}</p>

      </div >
      
      {/* Bloco de Resumo do Pedido - Incluindo Código de Rastreamento */}
      {
        pedido && (
          <div
            style={{
              marginTop: "2rem",
              border: "1px solid #ddd",
              padding: "1.5rem",
              borderRadius: "8px",
              backgroundColor: "#f3f4f6",
              maxWidth: "400px",
              width: "100%",
              textAlign: "left"
            }}
          >
            <h4 style={{ color: "#2563eb", marginTop: 0 }}>Resumo do Pedido Criado</h4>
            <p><strong>ID do Pedido:</strong> {pedido.id}</p>
            
            {/* NOVO CAMPO DE RASTREAMENTO */}
            {pedido.codigoRastreio && (
                <p><strong>Código de Rastreamento:</strong> <span style={{ backgroundColor: '#fff', padding: '5px 10px', borderRadius: '4px', fontWeight: 'bold', border: '1px dashed #2563eb' }}>{pedido.codigoRastreio}</span></p>
            )}

            <p><strong>Status Inicial:</strong> {pedido.status}</p>
          </div>
        )
      }
    </div >
  );
}

// Estilo auxiliar para os selects (para evitar repetição e melhorar a aparência)
const selectStyle: React.CSSProperties = { 
    width: "100%", 
    padding: "8px", 
    marginTop: "5px", 
    marginBottom: "10px", 
    borderRadius: "4px", 
    border: "1px solid #ccc" 
};