import { styled } from "styled-components";
import Plate from "../components/Plate";
import DarkModeButton from "../components/settings/DarkModeButton";
import SelectCategories from "../components/settings/SelectCategories";
import SubscribeStatus from "../components/settings/SubscribeStatus";

const Container = styled.div`
    height: 100%;
    width: 100%;
    gap: 10px;
    padding-top: 40px;
    padding-bottom: 40px;
    background-color: var(--background);
    color: var(--text);
    display: flex;
    align-items: center;
    justify-content: start;
    flex-direction: column;
`;

const Card = styled.div`
    position: relative;
    background-color: var(--foreground);
    color: var(--text);
    border-radius: 6px;
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.1);
    width: 80%;
    max-width: 600px;
    gap: 20px;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
`;

export default () => {
    return (
        <Container>
            <Plate>Configurações</Plate>
            <Card>
                <DarkModeButton />
                <SubscribeStatus />
                <SelectCategories />
            </Card>
        </Container>
    );
};