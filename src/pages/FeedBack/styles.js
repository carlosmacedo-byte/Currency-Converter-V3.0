import styled from "styled-components";

// Estilização da página de feedback

export const Headers = styled.div`
    display: flex;
    flex-direction: column;
    margin-bottom: 50px;

    @media (max-width: 600px) {
        margin-bottom: 24px;
    }
`;

export const Body = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    gap: 20px;

    @media (max-width: 600px) {
        flex-direction: column;
        padding: 24px 16px 0;
    }
`;

export const ButtonsMenu = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: 50px;
    margin: 50px 400px 50px 500px;

    @media (max-width: 600px) {
        margin: 0;
        gap: 8px;
        width: auto;
        flex: 1;
        justify-content: flex-start;
    }
`;

export const ConteinerHeaders = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    justify-content: center;

    @media (max-width: 600px) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 20px 16px 0;
        max-width: 452px;
        margin: 0 auto;
    }
`;

export const Temas = styled.div`
    background: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    width: 100px;
    height: 50px;
    margin: 50px;
    border: none;
    border-radius: 9.9px;
    border-color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.black : theme.white};
    display: flex;
    justify-content: center;
    align-items: center;

    @media (max-width: 600px) {
        margin: 0;
        width: 84px;
        height: 40px;
        flex-shrink: 0;
    }
`;

export const ButtonDark = styled.button`
    background: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.black : theme.white};
    padding: 8px 16px;
    width: 50%;
    height: 100%;
    font-weight: bold;
    font-size: 20px;
    border: none;
    border-radius: 10px 0px 0px 10px;
    cursor: pointer;

    &:hover {
        background: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.black : theme.white};
        color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    }

    @media (max-width: 600px) {
        padding: 0;
        font-size: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

export const ButtonClear = styled.button`
    background: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.black : theme.white};
    padding: 8px 16px;
    width: 50%;
    height: 100%;
    font-weight: bold;
    font-size: 20px;
    border: none;
    border-radius: 0px 10px 10px 0px;
    cursor: pointer;

    &:hover {
        background: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.black : theme.white};
        color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    }

    @media (max-width: 600px) {
        padding: 0;
        font-size: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

export const Caixa = styled.div`
    background: ${({ theme }) => theme.caixaBackground};
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 700px;
    height: 500px;
    border: 1px solid ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    border-radius: 15px;
    padding: 20px;

    @media (max-width: 600px) {
        width: 100%;
        max-width: 420px;
        height: auto;
        padding: 16px;
    }
`;

export const Information = styled.textarea`
    width: 550px;
    height: 300px;
    border: 1px solid ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    padding: 10px;
    margin: 20px;
    resize: none;
    font-family: inherit;

    @media (max-width: 600px) {
        width: 100%;
        height: 200px;
        margin: 12px 0;
    }
`;

export const ButtonCaixa = styled.button`
    background: ${({ theme }) => theme.buttonBg};
    color: ${({ theme }) => theme.white};
    padding: 8px 16px;
    width: 150px;
    height: 40px;
    font-weight: bold;
    font-size: 16px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    margin-top: 20px;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 1px 1px 10px 5px ${({ theme }) => theme.buttonShadow};
        border: solid 2px;
        border-color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    }

    @media (max-width: 600px) {
        width: 100%;
        max-width: 200px;
        margin-top: 8px;
    }
`;

export const Text = styled.p`
    margin: 10px;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
    font-family: Montserrat, sans-serif;
    line-height: 1.5;
    color: ${({ theme }) => theme.white};
`;

export const Alert = styled.p`
    color: ${({ theme, $error }) => $error ? theme.alertError : theme.alertSuccess};
    font-weight: 800;
    font-size: 15px;
    margin: 10px 0;
    min-height: 20px; 
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.9);
    text-align: center;
    letter-spacing: 0.5px;
`;