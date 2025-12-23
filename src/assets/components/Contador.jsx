import { useState } from "react";

export default function Contador() {

    const [inicio, setInicio] = useState('')
    const [fim, setFim] = useState('')
    const [passos, setPassos] = useState('')
    const [resultado, setResultado] = useState([])
    const [mensagem, setMensagem] = useState('')
    

    
    function fazerContagem() {
      
      setMensagem('')

      if(inicio === '' || fim === '' ||passos ===''){
        setMensagem('POR FAVOR, PREECHA TODOS OS CAMPOS!')
      }
      const inicioNum = Number(inicio)
      const fimNum = Number(fim)
      const passosNum = Number(passos)


      //Veririca se o Passo é maior que zero
      if(passosNum <= 0) {
        setMensagem('O PASSO DEVE SER MAIOR QUE ZERO!')
        setResultado([])
        return
      }
      //Verifica se o Inicio é mairo que o Fim
      if(inicioNum > fimNum) {
        setMensagem('O INICIO NÃO PODE SER MAIOR QUE O FIM!')
        setResultado([])
        return
      }

      //Verifica se o Inicio e o Fim são iguais
      if(inicioNum == fimNum) {
        setMensagem('INICIO E FIM NÃO PODEM SER IGUAIS!')
        setResultado([])
        return
      }

      let contagem = []
  
      for(let i = inicioNum; i <= fimNum; i += passosNum) {
        contagem.push(i)
      }
  
      setResultado(contagem)
    }



  return (
    <div className="main-container">
      <div className="headline">
        <h1>VAMOS CONTAR!</h1>
      </div>

      <div className="inp-ini">
        <h4>Inicio:</h4>
        <label htmlFor="Inicio:"></label>
        <input type="number"
        placeholder="Digite um número" 
        value={inicio}
        onChange={(e) => setInicio(e.target.value)}
        />
      </div>

      <div className="inp-fim">
        <h4>Fim:</h4>
        <input type="number" name="Fim" id="fim" 
        placeholder="Digite um número"
        value={fim}
        onChange={(e) => setFim(e.target.value)}
        />
      </div>

      <div className="inp-pas">
        <h4>Passo:</h4>
        <input type="number" name="Pas" id="pas" 
        placeholder="Digite um número"
        value={passos}
        onChange={(e) => setPassos(e.target.value)}
        />
      </div>


      <button className="btt" onClick={() => fazerContagem()}>
        Contar
      </button>
      <div>
         <div className="resultado">
                <h3>Resultado:</h3>
                {resultado.length > 0 ? (
                    <div className="numeros">
                        {resultado.map((numero, index) => (
                            <span key={index} className="numero">
                                {numero}
                                {index < resultado.length - 1 ? ' 👉 ' : ''}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p>Preencha os campos acima e clique em "Contar"</p>
                )}
            </div>
      </div>

      <div>
        {mensagem}
      </div>
    </div>
  );
}
