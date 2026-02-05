// import { useEffect, useState } from "react";
// import { getPerfil } from "../../services/api";

import { FolderSection } from "../FolderSection/FolderSection";
import { CloseButton, DivExperiencia, DivFormacao, ItensHabilidades, ModalBox, ModalDescription, ModalTitle, Overlay, Wrapper } from "./styles";
import { useState } from "react";

interface FormacaoTecnologia {
  id: number;
  instituicao: string;
  cursos: string[];
  ano: string;
}

interface ExperienciaTecnologia {
  id: number;
  empresa: string;
  funcao: string;
  ano: string;
}

interface HabilidadeTecnica {
  id: number;
  grupo: string;
  itens: string[];
}

  interface Perfil {
  formacoesTecnologia: FormacaoTecnologia[];
  experienciasTecnologia: ExperienciaTecnologia[];
  habilidadesTecnicas: HabilidadeTecnica[];
}

const perfil: Perfil = {
  formacoesTecnologia: [
    {
      id: 4,
      instituicao: "UDEMY",
      cursos: ["Java (cursando)", "Python (cursando)"],
      ano: "2026"
    },
    {
      id: 5,
      instituicao: "Faculdade UNIAMÉRICA Centro Universitário",
      cursos: ["Engenharia de Software (cursando)"],
      ano: "2025"
    },
    {
      id: 6,
      instituicao: "Escola Britânica de Artes Criativas e Tecnologia EBAC",
      cursos: ["Engenharia de Front-End", "Figma"],
      ano: "2024"
    }
  ],
  experienciasTecnologia: [
    {
      "id": 4,
      "empresa": "TopPrime Seguros e Saúde",
      "funcao": "Social Midia",
      "ano": "2025"
    }
  ],
  habilidadesTecnicas: [
    {
      "id": 1,
      "grupo": "Linguagens:",
      "itens": [
        "Java(8/17/21)",
        "JavaScript",
        "HTML5 (semântico)",
        "CSS3",
        "SASS"
      ]
    },
    {
      "id": 2,
      "grupo": "Frameworks & Libraries:",
      "itens": [
        "Spring Boot",
        "Angular",
        "React",
        "Vue.js"
      ]
    },
    {
      "id": 3,
      "grupo": "APIs:",
      "itens": [
        "REST / RESTful",
        "Integração front-end com back-end",
        "JSON",
        "Axios / Fetch"
      ]
    },
    {
      "id": 4,
      "grupo": "Arquitetura e Padrões:",
      "itens": [
        "MVC"
      ]
    },
    {
      "id": 5,
      "grupo": "Ferramentas & Design:",
      "itens": [
        "Figma",
        "Canva",
        "Trello",
        "Meta Business"
      ]
    },
    {
      "id": 6,
      "grupo": "Testes:",
      "itens": [
        "Jest",
        "Cypress (E2E)",
        "Playwright"
      ]
    },
    {
      "id": 7,
      "grupo": "Controle de versão:",
      "itens": [
        "Git",
        "GitHub"
      ]
    },
    {
      "id": 8,
      "grupo": "Banco de dados:",
      "itens": [
        "SQL",
        "PostgreSQL"
      ]
    },
    {
      "id": 9,
      "grupo": "DevOps:",
      "itens": [
        "Docker",
        "Maven"
      ]
    },
    {
      "id": 10,
      "grupo": "Deploy & Hosting:",
      "itens": [
        "Render",
        "Railway",
        "Vercel"
      ]
    }
  ]
}

function Technology() {
  // const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [modalOpen, setModalOpen] = useState<string | null>(null);

  // useEffect(() => {
  //   async function fetchData() {
  //     const data = await getPerfil();
  //     setPerfil(data);
  //   }
  //   fetchData();
  // }, []);

  function openModal(section: string): void {
    setModalOpen(section);
  }

  return (
    <Wrapper>
      <FolderSection
        title="Tecnologia"
        zIndex={3}
        top={180}
        bgColor="#E91E63"
        color="#FDE6F1"
        height="90px"
      />

      <FolderSection
        title="Formação"
        zIndex={2}
        top={140}
        bgColor="#ff92b6"
        color="#E91E63"
        height="90px"
        onClick={() => openModal("formacao")}
      />

      <FolderSection
        title="Experiência"
        zIndex={1}
        top={100}
        bgColor="#ffcedd"
        color="#E91E63"
        height="90px"
        onClick={() => openModal("experiencia")}
      />

      <FolderSection
        title="Habilidades"
        zIndex={0}
        top={60}
        bgColor="#fce4ec"
        color="#E91E63"
        height="90px"
        onClick={() => openModal("habilidades")}
      />

      {modalOpen && (
        <Overlay>
          <ModalBox>
            <ModalTitle>
              {modalOpen === "formacao" && "Formações em Tecnologia"}
              {modalOpen === "experiencia" && "Experiências em Tecnologia"}
              {modalOpen === "habilidades" && "Habilidades Técnicas"}
            </ModalTitle>

            <ModalDescription>
              {modalOpen === "formacao" && (
                <div>
                  {perfil?.formacoesTecnologia.map(form => (
                    <DivFormacao key={form.id}>
                      <li><strong>{form.instituicao} - ({form.ano})</strong> </li>
                      <ul style={{ marginTop: "4px" }}>
                        {form.cursos.map((curso, idx) => (
                          <li key={idx}>{curso}</li>
                        ))}
                      </ul>
                    </DivFormacao>
                  ))}
                </div>
              )}

              {modalOpen === "experiencia" && (
                <div>
                  {perfil?.experienciasTecnologia.map(exp => (
                    <DivExperiencia key={exp.id}>
                      <ul>
                        <li>
                          <strong>{exp.empresa} - ({exp.ano})</strong> <br /> {exp.funcao}
                        </li>
                      </ul>
                    </DivExperiencia>
                  ))}
                </div>
              )}

              {modalOpen === "habilidades" && (
                <ItensHabilidades>
                  {perfil?.habilidadesTecnicas.map(hab => (
                    <li key={hab.id}>
                      <strong>{hab.grupo}</strong>
                      <ul>
                        {hab.itens.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ItensHabilidades>
              )}

            </ModalDescription>
            <CloseButton onClick={() => setModalOpen(null)}>Fechar</CloseButton>
          </ModalBox>
        </Overlay>
      )}
    </Wrapper>
  );
}

export default Technology;





