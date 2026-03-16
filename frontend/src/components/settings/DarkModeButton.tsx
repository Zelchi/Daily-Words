import { CiDark } from "react-icons/ci";
import { styled } from "styled-components";
import { useSettings } from "../../hooks/useSetting";

const Option = styled.div`
    width: 100%;
    padding: 30px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const Text = styled.span`
    flex: 1;
    margin-left: 10px;
    font-size: 1rem;
`;

const Toggle = styled.button<{ $dataActive: string }>`
    width: 60px;
    height: 30px;
    border-radius: 999px;
    border: 2px solid var(--primary);
    background: ${props => props.$dataActive === "true" ? "var(--primary)" : "var(--background)"};
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    position: relative;
`;

const ToggleDot = styled.span<{ $dataActive: string }>`
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(${props => props.$dataActive === "true" ? "--background" : "--primary"});
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateX(${props => props.$dataActive === "true" ? "12px" : "-12px"});
    filter: brightness(${props => props.$dataActive === "true" ? "1.2" : "0.8"});
`;

export default function DarkModeButton() {
    const { darkMode, toggleDarkMode } = useSettings();

    return (
        <Option>
            <CiDark size={25} />
            <Text>Modo Escuro</Text>
            <Toggle $dataActive={darkMode.toString()} onClick={toggleDarkMode}>
                <ToggleDot $dataActive={darkMode.toString()} />
            </Toggle>
        </Option>
    );
}
