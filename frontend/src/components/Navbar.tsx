import { styled, keyframes } from 'styled-components'
import { useNavigate } from 'react-router';
import { FaHouseChimney } from "react-icons/fa6";
import { IoSettingsSharp } from "react-icons/io5";
import Icon from "@/assets/icons/favicon.png"

const swap = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const gearSpin = keyframes`
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
`;

const dash = keyframes`
    0%   { transform: translateX(0); }
    20%  { transform: translateX(-1px); }
    40%  { transform: translateX(1px); }
    50%  { transform: translateX(-1px); }
    60%  { transform: translateX(1px); }
    80%  { transform: translateX(-1px); }
    100% { transform: translateX(0); }
`;

const Container = styled.div`
    width: 100%;
    height: 55px;
    flex-shrink: 0;
    background-color: var(--primary);
    color: var(--text);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 75px;
    padding: clamp(5px, 10px, 15px);
    transition: background 0.3s ease-out;
    animation: ${swap} 0.3s ease-out;
`

const Settings = styled(IoSettingsSharp)`
    width: 30px;
    height: 30px;
    will-change: transform;
`;

const House = styled(FaHouseChimney)`
    width: 30px;
    height: 30px;
    will-change: transform;
`;

const Button = styled.div`
    padding: 5px 0px;
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 20px;
    font-size: clamp(10px, 15px, 20px);
    font-weight: 500;
    background-color: var(--primary);
    color: var(--text);

    &:active {
        background-color: var(--primary);
        filter: brightness(1.2);
    }

    &:hover {
        cursor: pointer;
        filter: brightness(1.2);
    }

    &:hover ${Settings} {
        animation: ${gearSpin} 2000ms linear infinite;
    }

    &:active ${Settings} {
        animation: ${gearSpin} 2000ms linear infinite;
    }

    &:hover ${House} {
        animation: ${dash} 500ms linear infinite;
    }

    &:active ${House} {
        animation: ${dash} 500ms linear infinite;
    }
`

const CenterIcon = styled.img`
    display: flex;
    position: absolute;
    top: 3px;
    left: 50%;
    transform: translateX(-50%);

    height: 75px;
    width: 75px;

    border: 5px solid var(--primary);
    border-radius: 20px;
`

export default () => {
    const navigate = useNavigate();
    return (
        <Container>
            <Button onClick={() => navigate("/")}><House /></Button>
            <Button onClick={() => navigate("/settings")}><Settings /></Button>
            <CenterIcon src={Icon} draggable={false} onClick={() => navigate("/")} />
        </Container >
    )
}