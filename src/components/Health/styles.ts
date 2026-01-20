import styled from "styled-components";

export const Wrapper = styled.section`
  position: relative;
  padding: 40px 0;

   @media (max-width: 768px) {
    display: flex;
    justify-content: center;
    }
`;

export const Overlay = styled.div`
  position: fixed; 
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5); 
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999; 
`;

export const ModalBox = styled.div`
  background: #fff;
  width: 400px;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0px 0px 15px rgba(0,0,0,0.3);
  text-align: center;
`;

export const ModalTitle = styled.h2`
  margin-bottom: 10px;
  color: black;
`;

export const ModalSubtitle = styled.h4`
  margin-bottom: 8px;
  color: #000000;
`;

export const ModalDescription = styled.div`
  margin-bottom: 15px;
  font-size: 14px;
  color: #000000;

  ul, li {
    color: #000000;
  }
`;

export const CloseButton = styled.button`
  background: #0083ff;
  color: #fff;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #0066cc;
  }
`;
