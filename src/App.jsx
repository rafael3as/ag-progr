import { useState } from 'react'
import './App.css'
import LogoNetflix from './img/net.png'
import dex from './img/dex.jpg'
import strang from './img/strang.jpg'
import inv from './img/inv.jpg'

export default function App() {
  const SERIE = [
    { nome: "dexter" },
    { nome: "stranger things" },
    { nome: "invencivel" },
  ];
 
  const [nome, setNome] = useState(""); 
  const [nota, setNota] = useState(1.0); 
  const [info, setInfo] = useState("");

  const dexter = () => {
    setNome("dexter");
    setNota(8.6)
    setInfo("Um perito forense que leva uma vida dupla como assassino de criminosos, seguindo um código moral.");
  };
  const strangerthings = () => {
    setNome("stranger \ things");
    setNota(8.7);
    setInfo("Um grupo de crianças enfrenta mistérios sobrenaturais em uma cidade cheia de segredos e experimentos.");
  };
  const invencivel = () => {
    setNome("invencivel");
    setNota(8.7);
    setInfo("Um jovem descobre seus poderes e aprende que ser herói é muito mais brutal do que parece.");
  };


  return (
    <>
      <header>
        <div className='usuario'></div>
        <img src={LogoNetflix} alt="Logo" />
      </header>

      <main className="lista-series">
        
        {/* ITEM DEXTER */}
        <div className="item-container">
          <button onClick={dexter} ><img src={dex} alt="" id='post'/></button>
          {nome === "dexter" && (
            <div className='serie'>
              <h2>{nome}</h2>
              <p>{info}</p>
              <p> {nota}⭐</p>
            </div>
          )}
        </div>
        <div className="item-container">
          <button onClick={strangerthings} ><img src={strang} alt="" id='post' /></button>
          {nome === "stranger \ things" && (
            <div className='serie'>
              <h2>{nome}</h2>
              <p>{info}</p>
              <p>{nota}⭐</p>
            </div>
          )}
        </div>
        <div className="item-container">
          <button onClick={invencivel}><img src={inv} alt="" id='post' /></button>
          {nome === "invencivel" && (
            <div className='serie' id='inv'>
              <h2>{nome}</h2>
              <p>{info}</p>
              <p>{nota}⭐</p>
            </div>
          )}
        </div>

      </main>
    </>
  )
}
