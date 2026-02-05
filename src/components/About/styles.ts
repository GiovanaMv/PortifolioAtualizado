import styled from 'styled-components';

export const Descricao = styled.section`
    display: flex;
    justify-content: center;
    padding-top: 12px;
`;

export const PrimeiraSecao = styled.div`
    text-align: center;
`;

export const Avatar = styled.img`
    width: 200px;
    border-radius: 100px;
    box-shadow: 3px 6px 3px rgba(0, 0, 0, 0.63);
`;

export const Nome = styled.h1`
    margin: 18px 0px 12px 0px;
`;

export const BreveDescricao = styled.p`
    width: 450px;
    margin: 14px 0px 14px 0px;
    text-align: justify;

    @media (max-width: 768px) {
    text-align: center;
    margin-left: 0px;
    width: 320px;
    }
`;

export const Icons = styled.div`
    i {
        margin: 12px;
        cursor: pointer;
        color: rgb(212, 78, 212);

        // color: rgb(238, 130, 238);
        // color: #9512DC;

        &:hover{
            // color: rgb(212, 78, 212);
            color: #00B9AE;
            }
    }
    font-size: 1.2rem;
`;

export const Curriculum = styled.div`
        display: grid;
        margin: 0px 0px 0px 0px;
        gap: 12px;
`;

export const Link = styled.a`
    font-size: 1.2rem;
    cursor: pointer;
    color: rgb(212, 78, 212);

    &:hover{
    // color: rgb(0, 148, 7);
    color: #00b99a;
    }
`;