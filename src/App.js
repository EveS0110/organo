import { useState } from 'react';
import Banner from './componentes/Banner';
import Formulario from './componentes/Formulario';
import Time from './componentes/Time';


function App() {

  const [times , setTimes] = useState([
  {
    nome: 'Programação',
    corPrimaria:'#57C278',
    corSecundaria:'#D9F7E9'
  },
  {
    nome: 'Front-end',
    corPrimaria:'#82CFFA',
    corSecundaria:'#E8F8FF'
  },
  {
    nome: 'Data Science',
    corPrimaria:'#A6D157',
    corSecundaria:'#F0F8E2'
  },
  {
    nome: 'Devops',
    corPrimaria:'#E06B69',
    corSecundaria:'#FDE7E8'
  },
  {
    nome: 'UX e Design',
    corPrimaria:'#DB6EBF',
    corSecundaria:'#FAE9F5'
  },
  {
    nome: 'Mobile',
    corPrimaria:'#FFBA05',
    corSecundaria:'#FFF5D9'
  },
  {
    nome: 'Inovação e Gestão',
    corPrimaria:'#FF8A29',
    corSecundaria:'#FFEEDF'
  },

  ]);

  const [colaboradores, setColaboradores] = useState([]);
  const aoNovoColaboradorAdicionado = (colaborador) => {
    setColaboradores([...colaboradores, colaborador])
  }

  function deletarColaborador(colaborador) {
    setColaboradores(colaboradores.filter(c => c !== colaborador));
  }

  function mudarCorDpTime(cor, nome) {
    setTimes(times.map(time => {
      if (time.nome === nome) {
        return { ...time, corPrimaria: cor };
      }
      return time;
    }))
  }
  
  return (
    <div className="App">
      <Banner />
      <Formulario times={times.map(time => time.nome)} aoColaboradorCadastrado={colaborador => aoNovoColaboradorAdicionado(colaborador)} />
     
      {times.map(time => <Time 
      mudarCor={mudarCorDpTime}
      key={time.nome} 
      nome={time.nome} 
      corPrimaria={time.corPrimaria} 
      corSecundaria={time.corSecundaria} 
      colaboradores={colaboradores}
      aoDeletar={deletarColaborador}
      />)}
    </div>
  );
}
  
export default App;
