import { styled, keyframes } from 'styled-components';
import { GoStar, GoStarFill } from "react-icons/go";
import type { Ref } from 'react';

const fadeIn = keyframes`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
`;

const Card = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    background-color: var(--foreground);
    border-radius: 6px;
    gap: 20px;
    padding: 10px clamp(10px, 2vw, 30px);
    flex-shrink: 0;
    box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    overflow-wrap: anywhere;
    transition: opacity 0.3s ease-out;
    animation: ${fadeIn} 0.3s ease-out;
`;

const FavoriteButton = styled.button`
    top: 0px;
    right: 0px;
    position: absolute;
    align-self: flex-end;
    background: transparent;
    border: 0;
    flex-shrink: 0;
    color: var(--primary);
    cursor: pointer;
    padding: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
`;

export const Title = styled.h1`
    color: var(--text);
    font-size: clamp(1.0rem, 5vw, 2.5rem);
    flex-shrink: 0;
    width: 100%;
    padding-right: 20px;
    display: flex;
`;

export const Content = styled.p`
    font-size: clamp(16px, 3vw, 24px);
    color: var(--text);
    overflow-wrap: anywhere;
    word-break: break-word;
    flex-shrink: 0;
    width: 100%;
    display: flex;
    white-space: pre-wrap;
    line-height: 1.3;
    text-align: center;
`;

export const Source = styled.p`
    font-size: clamp(0.8rem, 2vw, 1.2rem);
    text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.5);
    color: var(--text);
    opacity: 0.5;
    flex-shrink: 0;
    width: 100%;
    display: flex;
`;

type CardProps = {
    id: string;
    title: string;
    content: string;
    author: string;
    isFavorite?: boolean;
    onToggleFavorite?: (id: string) => void;
    ref?: Ref<HTMLDivElement>;
};

const CardComponent = ({
    id,
    title,
    content,
    author,
    isFavorite,
    onToggleFavorite,
    ref
}: CardProps) => {
    return (
        <Card ref={ref}>
            <FavoriteButton
                data-no-drag="true"
                onPointerDown={(e) => e.stopPropagation()}
                onPointerUp={(e) => e.stopPropagation()}
                onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite?.(id);
                }}
                aria-label="Favoritar"
                aria-pressed={!!isFavorite}
                disabled={!onToggleFavorite}
            >
                {isFavorite ? <GoStarFill size={30} /> : <GoStar size={30} />}
            </FavoriteButton>
            <Title>{title}</Title>
            <Content>{content}</Content>
            <Source>{author}</Source>
        </Card>
    );
};

export default CardComponent;