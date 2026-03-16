import { styled } from 'styled-components';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Controls = styled.div`
    background-color: var(--foreground);
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.1);
    width: 100%;
    height: 40px;
    flex-shrink: 0;
    padding: 5px;
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
`;

const NavButton = styled.button`
    width: 30px;
    height: 30px;
    border: 0;
    border-radius: 5px;
    background-color: var(--primary);
    color: var(--text);
    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: center;

    &:hover,
    &:active {
        filter: brightness(1.2);
    }
`;

const Dots = styled.div`
    display: flex;
    gap: 10px;
    align-items: center;
`;

const Dot = styled.button<{ $active?: boolean }>`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid var(--primary);
  background: ${({ $active }) => ($active ? 'var(--primary)' : 'transparent')};
  cursor: pointer;
`;

type CarouselControlsProps = {
    count: number;
    currentIndex: number;
    onPrevious: () => void;
    onNext: () => void;
    onDotClick: (index: number) => void;
};

const CarouselControls = ({
    count,
    currentIndex,
    onPrevious,
    onNext,
    onDotClick
}: CarouselControlsProps) => {
    return (
        <Controls>
            <NavButton onClick={onPrevious} aria-label="Anterior">
                <FaArrowLeft />
            </NavButton>

            <Dots>
                {Array.from({ length: count }).map((_, i) => (
                    <Dot
                        key={i}
                        $active={i === currentIndex}
                        onClick={() => onDotClick(i)}
                        aria-label={`Ir para slide ${i + 1}`}
                    />
                ))}
            </Dots>

            <NavButton onClick={onNext} aria-label="Próximo">
                <FaArrowRight />
            </NavButton>
        </Controls>
    );
};

export default CarouselControls;