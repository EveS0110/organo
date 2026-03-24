import { useState, useEffect } from 'react';
import Banner from './componentes/Banner';
import Formulario from './componentes/Formulario';
import Time from './componentes/Time';
import hexToRgba from 'hex-to-rgba';
import { v4 as uuidv4 } from 'uuid';

function App() {

  // --- 1. ESTADO DOS TIMES (Sempre usa cores padrão, mas salva mudanças) ---
  const [times, setTimes] = useState(() => {
    const salvos = localStorage.getItem('times');
    const timesSalvos = salvos ? JSON.parse(salvos) : null;
    
    // Cores padrão sempre
    const coresPadrao = [
      {id: uuidv4(), nome: 'Programação', cor: '#D9F7E9', corPrimaria: '#57C278' },
      {id: uuidv4(), nome: 'Front-end', cor: '#E8F8FF', corPrimaria: '#82CFFA' },
      {id: uuidv4(), nome: 'Data Science', cor: '#F0F8E2', corPrimaria: '#A6D157' },
      {id: uuidv4(), nome: 'Devops', cor: '#FDE7E8', corPrimaria: '#E06B69' },
      {id: uuidv4(), nome: 'UX e Design', cor: '#FAE9F5', corPrimaria: '#DB6EBF' },
      {id: uuidv4(), nome: 'Mobile', cor: '#FFF5D9', corPrimaria: '#FFBA05' },
      {id: uuidv4(), nome: 'Inovação e Gestão', cor: '#FFEEDF', corPrimaria: '#FF8A29' },
    ];

    // Se há dados salvos, aplica apenas as cores modificadas, mantendo IDs
    if (timesSalvos) {
      return coresPadrao.map(timePadrao => {
        const timeSalvo = timesSalvos.find(t => t.nome === timePadrao.nome);
        return timeSalvo ? { ...timePadrao, corPrimaria: timeSalvo.corPrimaria, cor: timeSalvo.cor } : timePadrao;
      });
    }
    
    return coresPadrao;
  });

  // --- 2. ESTADO DOS COLABORADORES (Com os fixos de exemplo) ---
  const [colaboradores, setColaboradores] = useState(() => {
    const salvos = localStorage.getItem('colaboradores');
    
    if (salvos) {
      return JSON.parse(salvos);
    }

    // Se não houver nada salvo, ele carrega estes aqui na primeira vez:
    return [
      { id: uuidv4(),
        nome: 'JULIANA AMOASEI',
        cargo: 'Desenvolvedora de software e instrutora',
        imagem: 'https://www.alura.com.br/assets/img/lideres/juliana-amoasei.1647533644.jpg',
        time: 'Programação'
      },
      { id: uuidv4(),
        nome: 'DANIEL ARTINE',
        cargo: 'Engenheiro de Software na Stone Age',
        imagem: 'https://www.alura.com.br/assets/img/lideres/daniel-artine.1647533644.jpg',
        time: 'Programação'
      },
      { id: uuidv4(),
        nome: 'GUILHERME LIMA',
        cargo: 'Desenvolvedor Python e JavaScript na Alura',
        imagem: 'https://www.alura.com.br/assets/img/lideres/guilherme-lima.1647533644.jpg',
        time: 'Front-end'
      },
      { id: uuidv4(),
        nome: 'PAULO SILVEIRA',
        cargo: 'Hipster e CEO da Alura',
        imagem: 'https://www.alura.com.br/assets/img/lideres/paulo-silveira.1647533644.jpg',
        time: 'Data Science'
      }
    ];
  });

  // --- 3. PERSISTÊNCIA (Salva sempre que mudar algo) ---
  useEffect(() => {
    localStorage.setItem('times', JSON.stringify(times));
    localStorage.setItem('colaboradores', JSON.stringify(colaboradores));
  }, [times, colaboradores]);

  // --- 4. FUNÇÕES DE AÇÃO ---
  function deletarColaborador(colaborador) {
    setColaboradores(colaboradores.filter(c => c.nome !== colaborador.nome));
  }

  function mudarCorDoTime(novaCor, id) {
    setTimes(times.map(time => {
      if (time.id === id) {
        return { 
          ...time, 
          corPrimaria: novaCor, 
          cor: hexToRgba(novaCor, '0.2') // Calcula a opacidade do fundo
        };
      }
      return time;
    }));
  }

  // Função para resetar cores para os valores padrão
  function resetarCores() {
    const coresPadrao = [
      { nome: 'Programação', cor: '#D9F7E9', corPrimaria: '#57C278' },
      { nome: 'Front-end', cor: '#E8F8FF', corPrimaria: '#82CFFA' },
      { nome: 'Data Science', cor: '#F0F8E2', corPrimaria: '#A6D157' },
      { nome: 'Devops', cor: '#FDE7E8', corPrimaria: '#E06B69' },
      { nome: 'UX e Design', cor: '#FAE9F5', corPrimaria: '#DB6EBF' },
      { nome: 'Mobile', cor: '#FFF5D9', corPrimaria: '#FFBA05' },
      { nome: 'Inovação e Gestão', cor: '#FFEEDF', corPrimaria: '#FF8A29' },
    ];

    setTimes(times.map(time => {
      const corPadrao = coresPadrao.find(c => c.nome === time.nome);
      return corPadrao ? { ...time, ...corPadrao } : time;
    }));
  }

  const aoNovoColaboradorAdicionado = (colaborador) => {
    setColaboradores([...colaboradores, colaborador]);
  };

  return (
    <div className="App">
      <Banner />
      <button onClick={resetarCores} style={{margin: '20px', padding: '10px'}}>Resetar Cores</button>
      <Formulario 
        times={times.map(time => time.nome)} 
        aoColaboradorCadastrado={colaborador => aoNovoColaboradorAdicionado(colaborador)} 
      />

      {times.map(time => (
        <Time
          mudarCor={mudarCorDoTime}
          key={time.id}
          id={time.id}
          nome={time.nome}
          corPrimaria={time.corPrimaria}
          cor={time.cor}
          colaboradores={colaboradores}
          aoDeletar={deletarColaborador}
        />
      ))}
    </div>
  );
}

export default App;