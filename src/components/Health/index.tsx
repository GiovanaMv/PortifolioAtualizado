import { useEffect, useState } from "react";
import { getPerfil } from "../../services/api";
import { FolderSection } from "../FolderSection/FolderSection";
import { CloseButton, ModalBox, ModalDescription, ModalSubtitle, ModalTitle, Overlay, Wrapper } from "./styles";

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

function Health() {
  const [modalOpen, setModalOpen] = useState<string | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);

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
      <ModalTitle>{modalOpen}</ModalTitle>
      <ModalSubtitle>
        {modalOpen === "formacao" ? "Formações na área da saúde" : "Experiências profissionais"}
      </ModalSubtitle>

      <ModalDescription>
        {modalOpen === "experiencia" && (
          <ul>
            {perfil?.experienciasSaude.map(exp => (
              <li key={exp.id}>
                <strong>{exp.empresa}</strong> — {exp.funcao} ({exp.ano})
              </li>
            ))}
          </ul>
        )}

        {modalOpen === "formacao" && (
          <ul>
            {perfil?.formacoesSaude.map(form => (
              <li key={form.id}>
                <strong>{form.instituicao}</strong> ({form.ano})
                <ul>
                  {form.cursos.map((curso, idx) => (
                    <li key={idx}>{curso}</li>
                  ))}
                </ul>
              </li>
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

export default Health;

