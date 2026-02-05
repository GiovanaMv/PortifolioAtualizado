// import { useEffect, useState } from "react";
// import { getPerfil } from "../../services/api";

import { FolderSection } from "../FolderSection/FolderSection";
import { Wrapper } from "./styles";

interface Site {
  id: number;
  tipo: string;
  valor: string;
}

// interface Perfil {
//   sites: Site[];
// }

const sites: Site[] = [
    {
      "id": 1,
      "tipo": "Cachorro",
      "valor": "https://furry-facts.vercel.app"
    },
    {
      "id": 2,
      "tipo": "Signos",
      "valor": "https://signos-angular.vercel.app"
    },
    {
      "id": 3,
      "tipo": "Books",
      "valor": "https://mini-books-eta.vercel.app"
    }
  ]


function Sites() {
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
        title="Sites"
        zIndex={4}
        top={-170}
        bgColor="#0AA5B5"
        color="#ffffff"
        height="90px"
      />

      
      {/* {perfil?.sites.map((site, index) => ( */}
      {sites.map((site, index) => (
        <FolderSection
          key={site.id}
          title={site.tipo}
          zIndex={3 - index}
          top={-210 - index * 40}
          bgColor={["#20c1d3", "#42e0f1", "#83f3ff"][index] || "#25c1d3"}
          color={index === 2 ? "#0AA5B5" : "#ffffff"}
          height="90px"
          href={site.valor}
        />
      ))}
    </Wrapper>
  );
}

export default Sites;






