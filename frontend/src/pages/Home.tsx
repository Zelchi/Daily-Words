import { keyframes, styled } from 'styled-components';
import Card from '../components/carousel/CardComponent';
import Carousel from '../components/carousel/Carousel';
import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useAPI';
import Plate from '../components/Plate';

const fadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const Container = styled.div`
    height: 100%;
    width: 100%;
    
    overflow-y: auto;
    scrollbar-gutter: stable both-edges;
    
    background-color: var(--background);

    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;

    gap: 10px;
    padding-top: 40px;
    padding-bottom: 40px;
`

const SoloContainer = styled.div`
    width: 80%;
    max-width: 600px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: ${fadeIn} 0.3s ease-out; 
`

const FavoriteContainer = styled.div`
    margin-top: 20px;
    width: 100%;
    height: auto;
    gap: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`

export default () => {

    const { GET, POST, DELETE } = useApi();
    const [phrase, setPhrase] = useState<Phrase[]>([]);
    const [favorites, setFavorites] = useState<Phrase[]>([]);
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [phraseData, favoritesData] = await Promise.all([
                    GET('/phrase/today'),
                    GET('/phrase/favorites')
                ]);
                setPhrase(phraseData.phrase ?? []);
                const favoritePhrases = (favoritesData.favorites ?? []).map((f: any) => f.phrase ?? f);
                setFavorites(favoritePhrases);
                setFavoriteIds(new Set(favoritePhrases.map((f: any) => f.id).filter(Boolean)));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    const data = new Date();
    const opcoes: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const dataFormatada = data.toLocaleDateString('pt-BR', opcoes);

    const toggleFavorite = async (phraseId: string) => {
        if (!phraseId) return;
        const isFavorite = favoriteIds.has(phraseId);

        try {
            if (isFavorite) {
                await DELETE('/phrase/favorites', { phraseId });
                setFavorites(prev => prev.filter(p => p.id !== phraseId));
                setFavoriteIds(prev => {
                    const next = new Set(prev);
                    next.delete(phraseId);
                    return next;
                });
            } else {
                await POST('/phrase/favorites', { phraseId });
                const added = phrase.find(p => p.id === phraseId);
                if (added) setFavorites(prev => [added, ...prev]);
                setFavoriteIds(prev => new Set(prev).add(phraseId));
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    return (
        <Container>
            <Plate>{dataFormatada}</Plate>
            {phrase.length == 0 && (<Plate>Nenhuma frase disponível hoje</Plate>)}
            {phrase.length == 1 && (
                <SoloContainer>
                    <Card
                        {...phrase[0]}
                        isFavorite={favoriteIds.has(phrase[0].id)}
                        onToggleFavorite={() => toggleFavorite(phrase[0].id)}
                    />
                </SoloContainer>
            )}
            {phrase.length >= 2 && (
                <Carousel
                    phrases={phrase}
                    isFavorite={(id) => favoriteIds.has(id)}
                    onToggleFavorite={toggleFavorite}
                />
            )}
            {favorites.length > 0 && (
                <FavoriteContainer>
                    <Plate>Favoritos</Plate>
                    <Carousel
                        phrases={favorites}
                        isFavorite={(id) => favoriteIds.has(id)}
                        onToggleFavorite={toggleFavorite}
                    />
                </FavoriteContainer>
            )}
        </Container>
    );

}