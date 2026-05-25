import { useState, useEffect } from "react";
import fotoPerfil from "../imgs/Perfil.png";

function Card() {
  const name = "Neymar";
  const time = "Santos Futebol Clube";
  const idade = "34";
  const gols = 20;
  const assistencias = 7;
  const posicao = "Atacante";
  const nacionalidade = "Brasileiro";

  const [curtidas, setCurtidas] = useState(0);
  const [curtido, setCurtido] = useState(false);
  const [expandido, setExpandido] = useState(false);

  useEffect(() => {
    if (curtido) {
      console.log(`❤️ ${name} foi curtido! Total: ${curtidas} curtidas`);
    } else {
      console.log(`💔 ${name} foi descurtido.`);
    }
  }, [curtido]);

  useEffect(() => {
    console.log(`✅ Card do ${name} carregado na tela!`);
  }, []);

  function handleCurtir() {
    if (curtido) {
      setCurtidas(curtidas - 1);
      setCurtido(false);
    } else {
      setCurtidas(curtidas + 1);
      setCurtido(true);
    }
  }

  function handleExpandir() {
    setExpandido(!expandido);
  }

  return (
    <div className={`div ${curtido ? "curtido" : ""}`}>
      <h1>{name}</h1>

      <img
        src={fotoPerfil}
        alt="Foto do usuário"
        width="200"
      />

      <p>Nome: {name}</p>
      <p>Clube: {time}</p>
      <p>Gols: {gols}</p>
      <p>Idade: {idade}</p>

      {expandido && (
        <div className="extras">
          <p>Assistências: {assistencias}</p>
          <p>Posição: {posicao}</p>
          <p>Nacionalidade: {nacionalidade}</p>
        </div>
      )}

      <div className="botoes">
        <button className="btn-expandir" onClick={handleExpandir}>
          {expandido ? "👁️ Ver menos" : "👁️ Ver mais"}
        </button>

        <button className="btn-curtir" onClick={handleCurtir}>
          {curtido ? "💔 Descurtir" : "❤️ Curtir"}
        </button>
      </div>

      {curtidas > 0 && (
        <p className="curtidas">❤️ {curtidas} {curtidas === 1 ? "curtida" : "curtidas"}</p>
      )}

      {curtido && <p className="destaque">🔥 Jogador favoritado!</p>}
    </div>
  );
}

export default Card;