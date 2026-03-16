import { styled, keyframes, css } from 'styled-components';
import { useMemo, useRef, useState } from 'react';
import CardComponent from '@/components/carousel/CardComponent';
import CarouselControls from '@/components/carousel/CarouselControls';

const fadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const slideInUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(10px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`;

const CarouselRoot = styled.section`
    width: 80%;
    max-width: 600px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: ${fadeIn} 0.3s ease-out;
`;

const Viewport = styled.div<{ $height: number; $dragging: boolean }>`
    position: relative;
    overflow: hidden;
    border-radius: 6px;
    touch-action: pan-y;
    user-select: none;
    height: ${({ $height }) => `${Math.max($height, 1)}px`};
    transition: ${({ $dragging }) => $dragging ? 'none' : 'height 260ms ease'};
    box-shadow: ${({ $dragging }) => $dragging ? 'none' : '5px 5px 5px rgba(0, 0, 0, 0.1)'};
`;

const Stage = styled.div`
    display: grid;
`;

const Layer = styled.div<{ $animate?: boolean }>`
    grid-area: 1 / 1;
    will-change: transform, opacity;
    ${({ $animate }) => $animate && css`animation: ${slideInUp} 200ms ease;`}
`;

type Props = {
    phrases: Phrase[];
    isFavorite?: (id: string) => boolean;
    onToggleFavorite?: (id: string) => void;
};

const wrapIndex = (index: number, length: number) => {
    if (length === 0) return 0;
    return (index + length) % length;
};

const Carousel = ({ phrases, isFavorite, onToggleFavorite }: Props) => {
    const [index, setIndex] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [dragDeltaX, setDragDeltaX] = useState(0);
    const [_, forceRender] = useState(0);

    const viewportRef = useRef<HTMLDivElement | null>(null);
    const startXRef = useRef(0);
    const widthRef = useRef(1);
    const heightsRef = useRef<Record<number, number>>({});

    const count = phrases.length;

    const targetIndex = useMemo(() => {
        if (!isDragging || dragDeltaX === 0 || count === 0) return index;
        const direction = dragDeltaX < 0 ? 1 : -1;
        return wrapIndex(index + direction, count);
    }, [isDragging, dragDeltaX, index, count]);

    const progress = Math.min(Math.abs(dragDeltaX) / Math.max(widthRef.current, 1), 1);

    const registerCardHeight = (cardIndex: number) => (node: HTMLDivElement | null) => {
        if (!node) return;
        const h = node.offsetHeight;
        if (heightsRef.current[cardIndex] !== h) {
            heightsRef.current[cardIndex] = h;
            forceRender((v) => v + 1);
        }
    };

    const currentHeight = heightsRef.current[index] ?? 0;
    const targetHeight = heightsRef.current[targetIndex] ?? currentHeight;
    const viewportHeight = isDragging ? currentHeight + (targetHeight - currentHeight) * progress : currentHeight;

    const startDrag = (clientX: number) => {
        if (!viewportRef.current || count < 2) return;
        widthRef.current = viewportRef.current.clientWidth || 1;
        startXRef.current = clientX;
        setIsDragging(true);
        setDragDeltaX(0);
    };

    const moveDrag = (clientX: number) => {
        if (!isDragging) return;
        setDragDeltaX(clientX - startXRef.current);
    };

    const endDrag = () => {
        if (!isDragging) return;
        const threshold = widthRef.current * 0.2;
        if (Math.abs(dragDeltaX) > threshold && count > 1) {
            setIndex((prev) => wrapIndex(prev + (dragDeltaX < 0 ? 1 : -1), count));
        }
        setIsDragging(false);
        setDragDeltaX(0);
    };

    if (count === 0) return null;

    return (
        <CarouselRoot>
            <Viewport
                ref={viewportRef}
                $height={viewportHeight}
                $dragging={isDragging}
                onPointerDown={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest('[data-no-drag="true"]')) return;

                    (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
                    startDrag(e.clientX);
                }}
                onPointerMove={(e) => moveDrag(e.clientX)}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
            >
                <Stage>
                    <Layer
                        key={`current-${index}`}
                        $animate={!isDragging}
                        style={{
                            opacity: isDragging ? 1 - progress : 1,
                            transform: isDragging ? `translateY(${-12 * progress}px) scale(${1 - 0.04 * progress})` : undefined
                        }}
                    >
                        <CardComponent
                            id={phrases[index].id}
                            title={phrases[index].title}
                            content={phrases[index].content}
                            author={phrases[index].author}
                            isFavorite={isFavorite?.(phrases[index].id)}
                            onToggleFavorite={onToggleFavorite}
                            ref={registerCardHeight(index)}
                        />
                    </Layer>
                </Stage>
            </Viewport>
            <CarouselControls
                count={count}
                currentIndex={index}
                onPrevious={() => setIndex((prev) => wrapIndex(prev - 1, count))}
                onNext={() => setIndex((prev) => wrapIndex(prev + 1, count))}
                onDotClick={(i) => setIndex(i)}
            />
        </CarouselRoot>
    );
};

export default Carousel;