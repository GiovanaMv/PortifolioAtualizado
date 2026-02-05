// import { useEffect, useState } from 'react';
// import { getPerfil } from '../../services/api';

import AvatarImg from '../../assets/images/perfil2.png';
import CurriculoTec from '../../assets/pdfs/Giovana Tecnologia.pdf';
import CurriculoSau from '../../assets/pdfs/Giovana Saúde.pdf';

import { Avatar, BreveDescricao, Curriculum, Descricao, Icons, Link, Nome, PrimeiraSecao } from './styles'

interface Contato {
  id: number;
  tipo: string;
  valor: string;
}

interface Perfil {
  nome: string;
  descricao: string;
  contatos: Contato[];
}

const perfil: Perfil = {
  nome: "Giovana Maia",
  descricao: "Estudante de Engenharia de Software apaixonada por tecnologia, ciência e criatividade. Tem grande interesse pela área da saúde, especialmente em biologia, química e ambientes laboratoriais. Desenvolve soluções em Front-end, APIs com Java e Spring Boot, além de projetos voltados para jogos digitais. Está em constante aprendizado, aprofundando seus estudos em Java e Python. Nas horas vagas, explora a arte por meio da pintura e outras atividades criativas.",
  "contatos": [
    {
      "id": 1,
      "tipo": "Whatsapp",
      "valor": "https://wa.me/5592982479755"
    },
    {
      "id": 2,
      "tipo": "Instagram",
      "valor": "https://www.instagram.com/giovana_mav"
    },
    {
      "id": 3,
      "tipo": "Email",
      "valor": "mailto:maiagiovana644@gmail.com"
    },
    {
      "id": 4,
      "tipo": "LinkedIn",
      "valor": "https://www.linkedin.com/in/giovana-maia1212"
    }
  ],
}

function Sobre() {
  // const [perfil, setPerfil] = useState<Perfil | null>(null);

  // useEffect(() => {
  //   async function fetchData() {
  //     const data = await getPerfil();
  //     setPerfil(data);
  //   }
  //   fetchData();
  // }, []);

  return (
    // <>
    //   {perfil && (
        <Descricao>
          <PrimeiraSecao>
            <Avatar src={AvatarImg} alt="Avatar" />
            <Nome>{perfil.nome}</Nome>
            <Icons>
              {perfil.contatos.map((contato) => (
                <a key={contato.id} href={contato.valor} target="_blank" rel="noopener noreferrer">
                  {contato.tipo === 'Instagram' && <i className="bi bi-instagram"></i>}
                  {contato.tipo === 'LinkedIn' && <i className="bi bi-linkedin"></i>}
                  {contato.tipo === 'Whatsapp' && <i className="bi bi-whatsapp"></i>}
                  {contato.tipo === 'Email' && <i className="bi bi-envelope-fill"></i>}
                </a>
              ))}
            </Icons>

            <BreveDescricao>{perfil.descricao}</BreveDescricao>
            <Curriculum>
              <Link href={CurriculoSau} rel="noopener noreferrer" target="_blank">
                baixar curriculo Saúde
              </Link>
              <Link href={CurriculoTec} rel="noopener noreferrer" target="_blank">
                baixar curriculo Tecnologia
              </Link>
            </Curriculum>
          </PrimeiraSecao>
        </Descricao>
      )}
  //   </>
  // )
// }

export default Sobre
