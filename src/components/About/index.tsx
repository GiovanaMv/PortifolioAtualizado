import { useEffect, useState } from 'react';
import { getPerfil } from '../../services/api';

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

function Sobre() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getPerfil();
      setPerfil(data);
    }
    fetchData();
  }, []);

  return (
    <>
      {perfil && (
        <Descricao>
          <PrimeiraSecao>
            <Avatar src="https://res.cloudinary.com/dqdo9kzky/image/upload/v1767881876/9611bfaea1a12995ae75575769ff4249_f33bi3.png" alt="Avatar" />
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
              <Link href='https://apiportifolioatualizado-2.onrender.com/curriculo/saude' rel="noopener noreferrer">
                baixar curriculo Saúde
              </Link>
              <Link href='https://apiportifolioatualizado-2.onrender.com/curriculo/tecnologia' rel="noopener noreferrer">
                baixar curriculo Tecnologia
              </Link>
            </Curriculum>
          </PrimeiraSecao>
        </Descricao>
      )}
    </>
  )
}

export default Sobre
