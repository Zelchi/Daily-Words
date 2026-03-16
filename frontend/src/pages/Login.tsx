import { styled, keyframes } from 'styled-components'
import GoogleLogin from '../components/GoogleLogin'
import icon from '../assets/icons/favicon.png'

const swap = keyframes`
  from {
    background-color: var(--primary);
  }
  to {
    background-color: var(--background);
  }
`;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100dvh;
    width: 100dvw;
    padding: clamp(1rem, 5vw, 2rem);
    background-color: var(--background);
    transition: background 0.3s ease-out;
    animation: ${swap} 1s ease-out;
`

const Card = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: clamp(1rem, 5vw, 2rem);
    border-radius: 6px;
    background-color: var(--foreground);
    
    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
`

const Title = styled.h1`
    color: var(--text);
    padding: 10px;
    font-size: clamp(1.0rem, 5vw, 2.5rem);
`

const Icon = styled.img`
    background: transparent;
    width: 80px;
    height: 80px;
`

const Sub = styled.p`
    color: var(--text);
    font-size: clamp(0.8rem, 3vw, 1.2rem);
    text-align: center;
    margin: 1rem 0;
    width: clamp(200px, 50%, 400px);
`

const OffSub = styled.p`
    color: var(--text);
    font-size: clamp(0.8rem, 1vw, 1.1rem);
    text-align: center;
    padding-top: 20px;
    opacity: 0.6;
    width: clamp(200px, 80%, 500px);
`

export default () => {
    return (
        <Container>
            <Card>
                <Title>Bem-Vindo a Daily Words!</Title>
                <Icon src={icon} alt="App Icon" />
                <Sub>Inicie sessão para receber sua dose diária de inspiração.</Sub>
                <GoogleLogin />
                <OffSub>Ao iniciar sessão, você concorda com nossos Termos de Serviço e Política de Privacidade.</OffSub>
            </Card>
        </Container>
    )
}