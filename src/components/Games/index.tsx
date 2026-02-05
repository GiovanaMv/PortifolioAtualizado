// import { useEffect, useState } from "react";
// import { getPerfil } from "../../services/api";

import { FolderSection } from "../FolderSection/FolderSection";
import { Wrapper } from "./styles";

// interface Perfil {
//   jogos: string[];
// }

interface Games {
  jogos: string[];
 }
 const jogos: Games = {
  jogos: ["https://menu-mini-jogos.vercel.app"]
 };

function Games() {
  // const [perfil, setPerfil] = useState<Perfil | null>(null);

  // useEffect(() => {
  //   async function fetchData() {
  //     const data = await getPerfil();
  //     setPerfil(data);
  //   }
  //   fetchData();
  // }, []);

  return (
    <Wrapper>
      <FolderSection
        title="Games"
        zIndex={3}
        top={-170}
        bgColor="#8A2BE2"
        color="#FFF0F5"
        height="90px"
      />

      {/* {perfil?.jogos.map((jogo) => ( */}
      {jogos?.jogos.map((jogo) => (
        <FolderSection
        key={jogo}
        title={`Lista de Jogos`}
        zIndex={1}
        top={-210}
        bgColor="#e7cdff"
        color="#8A2BE2"
        height="90px"
        href={jogo}  
      />
      ))}
    </Wrapper>
  );
}

export default Games;





