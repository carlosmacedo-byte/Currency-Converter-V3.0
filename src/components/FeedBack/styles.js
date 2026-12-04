import styled from "styled-components";

// Estilização do botão de feedback
export const ButtonFeedback = styled.button`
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
    position: relative;
    left: 50px;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 1px 1px 10px 5px ${({ theme }) => theme.buttonShadow};
        border: solid 2px;
        border-color: ${({ theme }) => theme.backgroundMain === '#121212' ? theme.white : theme.black};
    }

    @media (max-width: 600px) {
        position: static;
        flex: 1;
        width: auto;
        min-width: 0;
        height: 40px;
        padding: 8px 10px;
        font-size: 14px;
        white-space: nowrap;
    }
`;