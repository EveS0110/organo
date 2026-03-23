import Colaborador from '../Colaborador'
import './Time.css'

const Time = ({ nome, corPrimaria, corSecundaria, colaboradores, aoDeletar, mudarCor }) => {
    const css = { backgroundColor: corSecundaria }
    const colaboradoresDoTime = colaboradores.filter(colaborador => colaborador.time === nome)

    return (
        (colaboradoresDoTime.length > 0) && <section className='time' style={css}>
            <input onChange={evento => mudarCor(evento.target.value, nome)} value={corPrimaria} type='color' className='input-cor' />
            <h3 style= {{ borderColor: corPrimaria }}>{nome}</h3>
        <div className='colaboradores'>
          {colaboradoresDoTime.map(colaborador  =>{
            return  <Colaborador corDeFundo={corPrimaria} key={colaborador.nome} nome={colaborador.nome} cargo={colaborador.cargo} imagem={colaborador.imagem} aoDeletar={() => aoDeletar(colaborador)}  />; 
          })}
        </div>
        </section>
    )

}

export default Time