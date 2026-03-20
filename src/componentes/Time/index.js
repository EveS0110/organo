import Colaborador from '../Colaborador'
import './Time.css'

const Time = (props) => {
    const css = { backgroundColor: props.corSecundaria }
    const colaboradoresDoTime = props.colaboradores.filter(colaborador => colaborador.time === props.nome)
    
    return (
        (colaboradoresDoTime.length > 0) && <section className='time' style={css}>
            <h3 style= {{ borderColor: props.corPrimaria }}>{props.nome}</h3>
        <div className='colaboradores'>
          {colaboradoresDoTime.map(colaborador  => <Colaborador corDeFundo={props.corPrimaria} key={colaborador.nome} nome={colaborador.nome} cargo={colaborador.cargo} imagem={colaborador.imagem} /> )}
        </div>
        </section>
    )

}

export default Time