import { useState } from "react";
import "./App.css";

function App() {
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");
  const [erro, setErro] = useState("");

  async function buscarCep(cepDigitado) {
    const cepLimpo = cepDigitado.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      limparCampos();
      setErro("CEP inválido");
      return;
    }

    try {
      const response = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );

      const dados = await response.json();

      if (dados.erro) {
        setErro("CEP não encontrado");
        limparCampos();
        return;
      }

      setErro("");

      setRua(dados.logradouro);
      setBairro(dados.bairro);
      setCidade(dados.localidade);
      setEstado(dados.uf);

    } catch {
      setErro("Erro ao consultar CEP");
      limparCampos();
    }
  }

  function limparCampos() {
    setRua("");
    setBairro("");
    setCidade("");
    setEstado("");
  }

  return (
    <div className="min-h-screen bg-cyan-300 flex items-center justify-center">
      <div className="bg-gray-100 w-[70%] max-w-5xl p-12">
        <form className="flex flex-col items-center">
          <h2 className="text-4xl font-bold mb-10">
            Address
          </h2>

          <input
            type="text"
            placeholder="CEP"
            value={cep}
            maxLength="9"
            onChange={(e) => setCep(e.target.value)}
            onBlur={() => buscarCep(cep)}
            className={`w-[70%] p-3 border outline-none ${
              erro
                ? "border-red-400 bg-red-50"
                : "border-gray-400"
            }`}
          />

          {erro && (
            <p className="w-[70%] text-red-400 mt-2 mb-4">
              O CEP informado é inválido.
            </p>
          )}

          <input
            type="text"
            placeholder="Rua"
            value={rua}
            onChange={(e) => setRua(e.target.value)}
            className="w-[70%] p-3 border border-gray-400 mt-4"
          />

          <input
            type="text"
            placeholder="Número"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            className="w-[70%] p-3 border border-gray-400 mt-4"
          />

          <input
            type="text"
            placeholder="Bairro"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            className="w-[70%] p-3 border border-gray-400 mt-4"
          />

          <input
            type="text"
            placeholder="Estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="w-[70%] p-3 border border-gray-400 mt-4"
          />

          <input
            type="text"
            placeholder="Cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            className="w-[70%] p-3 border border-gray-400 mt-4"
          />
        </form>
      </div>
    </div>
  );
}

export default App;