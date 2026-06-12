
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("entrada");

  const [movimentos, setMovimentos] = useState(() => {
    const dados = localStorage.getItem("financeiro");
    return dados ? JSON.parse(dados) : [];
  });

  useEffect(() => {
    localStorage.setItem("financeiro", JSON.stringify(movimentos));
  }, [movimentos]);

  const adicionarMovimento = () => {
    if (!descricao || !valor) {
      alert("Preencha todos os campos");
      return;
    }

    const novo = {
      id: Date.now(),
      descricao,
      valor: parseFloat(valor),
      tipo,
    };

    setMovimentos([...movimentos, novo]);
    setDescricao("");
    setValor("");
    setTipo("entrada");
  };

  const excluirMovimento = (id) => {
    const lista = movimentos.filter((item) => item.id !== id);
    setMovimentos(lista);
  };

  const entradas = movimentos
    .filter((m) => m.tipo === "entrada")
    .reduce((acc, item) => acc + item.valor, 0);

  const saidas = movimentos
    .filter((m) => m.tipo === "saida")
    .reduce((acc, item) => acc + item.valor, 0);

  const saldo = entradas - saidas;

  return (
    <div className="container">
      <h1>Controle Financeiro</h1>

      <div className="resumo">
        <div className="card">
          <h3>Entradas</h3>
          <p>R$ {entradas.toFixed(2)}</p>
        </div>

        <div className="card">
          <h3>Saídas</h3>
          <p>R$ {saidas.toFixed(2)}</p>
        </div>

        <div className="card">
          <h3>Saldo</h3>
          <p>R$ {saldo.toFixed(2)}</p>
        </div>
      </div>

      <div className="formulario">
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <input
          type="number"
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="entrada">Entrada</option>
          <option value="saida">Saída</option>
        </select>

        <button onClick={adicionarMovimento}>
          Adicionar
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Valor</th>
            <th>Tipo</th>
            <th>Ação</th>
          </tr>
        </thead>

        <tbody>
          {movimentos.map((item) => (
            <tr key={item.id}>
              <td>{item.descricao}</td>
              <td>R$ {item.valor.toFixed(2)}</td>
              <td>{item.tipo}</td>
              <td>
                <button
                  className="delete"
                  onClick={() => excluirMovimento(item.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App

