// import { useEffect, useState } from "react";
// import { getPerfil } from "../../services/api";
import { FolderSection } from "../FolderSection/FolderSection";
import { CloseButton, ModalBox, ModalDescription, ModalTitle, Overlay, UlExperiencia, UlFormacao, Wrapper } from "./styles";
import { useState } from "react";

interface ExperienciaSaude {
  id: number;
  empresa: string;
  funcao: string;
  ano: string;
}

interface FormacaoSaude {
  id: number;
  instituicao: string;
  cursos: string[];
  ano: string;
}

interface Perfil {
  experienciasSaude: ExperienciaSaude[];
  formacoesSaude: FormacaoSaude[];
}

const perfil: Perfil = {
  formacoesSaude: [
    {
      "id": 1,
      "instituicao": "EDUCAC Brasil",
      "cursos": [
        "Fórmulas Magistrais",
        "Bioquímica",
        "Bacterioscopía"
      ],
      "ano": "2024/2026"
    },
    {
      "id": 2,
      "instituicao": "Centro de Ensino Literatus",
      "cursos": [
        "Técnico de Análise Clínica"
      ],
      "ano": "2023"
    },
    {
      "id": 3,
      "instituicao": "Cetess Instituto Educacional",
      "cursos": [
        "Imunologia Clínica Laboratorial",
        "Urinálise e Fisiologia Renal"
      ],
      "ano": "2022"
    }

  ],
  experienciasSaude: [
     {
      "id": 1,
      "empresa": "Fórmulas da Amazônia",
      "funcao": "Auxiliar de Laboratório (Sólidos)",
      "ano": "2024"
    },
    {
      "id": 2,
      "empresa": "Laboratório AMAZONLIFE Medicina Ocupacional",
      "funcao": "Técnico de Análise Clínica",
      "ano": "2023"
    },
    {
      "id": 3,
      "empresa": "Pague Menos S.A",
      "funcao": "Jovem Aprendiz (Auxiliar administrativo e financeiro)",
      "ano": "2018/2019"
    }
  ]
}


function Health() {
  const [modalOpen, setModalOpen] = useState<string | null>(null);
  // const [perfil, setPerfil] = useState<Perfil | null>(null);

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
        title="Saúde"
        zIndex={3}
        top={180}
        bgColor="#961100"
        color="white"
        height="90px"
      />

      <FolderSection
        title="Formação"
        zIndex={2}
        top={140}
        bgColor="#ffc7c7"
        color="#961100"
        height="90px"
        onClick={() => openModal("formacao")}
      />

      <FolderSection
        title="Experiência"
        zIndex={1}
        top={100}
        bgColor="rgb(255, 233, 233)"
        color="#961100"
        height="90px"
        onClick={() => openModal("experiencia")}
      />

      {modalOpen && (
        <Overlay>
          <ModalBox>
            <ModalTitle>
              {modalOpen === "formacao" && "Formações na área da Saúde"}
              {modalOpen === "experiencia" && "Experiências na área da Saúde"}
            </ModalTitle>

            <ModalDescription>
              {modalOpen === "experiencia" && (
                <UlExperiencia>
                  {perfil?.experienciasSaude.map(exp => (
                    <li key={exp.id}>
                      <strong>{exp.empresa} - ({exp.ano})</strong><br/> {exp.funcao} 
                    </li>
                  ))}
                </UlExperiencia>
              )}

              {modalOpen === "formacao" && (
                <UlFormacao>
                  {perfil?.formacoesSaude.map(form => (
                    <li key={form.id}>
                      <strong>{form.instituicao} - ({form.ano})</strong> 
                      <ul>
                        {form.cursos.map((curso, idx) => (
                          <li key={idx}>{curso}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </UlFormacao>
              )}
            </ModalDescription>

            <CloseButton onClick={() => setModalOpen(null)}>Fechar</CloseButton>
          </ModalBox>
        </Overlay>
      )}
    </Wrapper>
  );
}

export default Health;

