import { useEffect, useState } from "react";
import { getPerfil } from "../../services/api";
import { FolderSection } from "../FolderSection/FolderSection";
import { CloseButton, ModalBox, ModalDescription, ModalTitle, Overlay, Wrapper } from "./styles";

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

interface Perfil {
  formacoesTecnologia: FormacaoTecnologia[];
  experienciasTecnologia: ExperienciaTecnologia[];
  habilidadesTecnicas: string[];
}

function Technology() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [modalOpen, setModalOpen] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getPerfil();
      setPerfil(data);
    }
    fetchData();
  }, []);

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
              {modalOpen === "formacao" && "Formações em tecnologia"}
              {modalOpen === "experiencia" && "Experiências em tecnologia"}
              {modalOpen === "habilidades" && "Habilidades técnicas"}
            </ModalTitle>


            <ModalDescription>
              {modalOpen === "formacao" && (
                <div>
                  {perfil?.formacoesTecnologia.map(form => (
                    <div key={form.id} style={{ marginBottom: "12px", textAlign: "left" }}>
                      <strong>{form.instituicao}</strong> ({form.ano})
                      <ul style={{ marginTop: "4px" }}>
                        {form.cursos.map((curso, idx) => (
                          <li key={idx}>{curso}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}


              {modalOpen === "experiencia" && (
                <div>
                  {perfil?.experienciasTecnologia.map(exp => (
                    <div key={exp.id} style={{ marginBottom: "8px", textAlign: "left" }}>
                      <strong>{exp.empresa}</strong> — {exp.funcao} ({exp.ano})
                    </div>
                  ))}
                </div>
              )}

              {modalOpen === "habilidades" && (
                <ul style={{ textAlign: "left" }}>
                  {perfil?.habilidadesTecnicas.map((hab, idx) => (
                    <li key={idx}>{hab}</li>
                  ))}
                </ul>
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





