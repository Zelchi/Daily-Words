declare global {

    interface Phrase {
        id: string;
        title: string;
        content: string;
        author: string;
        source: string;
        date: string;
        categoryId: string;
        category?: {
            id: string;
            name: string;
        };
        createdAt: string;
        updatedAt: string;
    }

    interface PhraseFavorite {
        id: string;
        userId: string;
        phraseId: string;
        phrase: Phrase;
        createdAt: string;
    }

}

export { };