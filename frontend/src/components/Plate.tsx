import { styled } from "styled-components"

const Container = styled.div`
    width: 80%;
    max-width: 600px;
    height: 30px;
    background-color: var(--primary);
    color: var(--text);

    border-radius: 6px;
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.1);

    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;

    h1 {
        font-weight: 300;
        font-size: 16px;
    }
`

export default (props: { children: string }) => {
    return (
        <Container>
            <h1>
                {props.children}
            </h1>
        </Container>
    )
}