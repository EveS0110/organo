import Colaborador from '../Colaborador'
import './Time.css'

const Time = ({ id, nome, corPrimaria, cor, colaboradores, aoDeletar, mudarCor }) => {
    // Usamos a cor que já vem com opacidade do App.js
    const css = { backgroundColor: cor }

    const colaboradoresDoTime = colaboradores.filter(colaborador => colaborador.time === nome)

    return (
        (colaboradoresDoTime.length > 0) && (
            <section className='time' style={css}>
                <input 
                    onChange={evento => mudarCor(evento.target.value, id)} 
                    // Garante que o input sempre tenha um valor inicial
                    value={corPrimaria || '#000000'} 
                    type='color' 
                    className='input-cor' 
                />
                <h3 style={{ borderColor: corPrimaria }}>{nome}</h3>
                <div className='colaboradores'>
                    {colaboradoresDoTime.map(colaborador => {
                        return (
                            <Colaborador 
                                corDeFundo={corPrimaria} 
                                key={colaborador.nome} 
                                nome={colaborador.nome} 
                                cargo={colaborador.cargo} 
                                imagem={colaborador.imagem} 
                                aoDeletar={() => aoDeletar(colaborador)} 
                            />
                        );
                    })}
                </div>
            </section>
        )
    )
}

export default Time