import { useEffect, useState } from "react";
import { styled } from "styled-components";
import { useApi } from "../../hooks/useAPI";

const Text = styled.span`
    width: 100%;
    font-size: 16px;
    text-align: center;
    border-bottom: 1px solid var(--primary);
`;

const CategorySection = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const CategoryList = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 10px;
`;

const CategoryItem = styled.button<{ $active: boolean }>`
    padding: 10px;
    border-radius: 6px;
    background: ${({ $active }) => ($active ? "var(--primary)" : "var(--background)")};
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;

    &:hover {
        filter: brightness(1.1);
    }
`;

export default function SelectCategories() {
    const { GET, PUT } = useApi();
    const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([]);
    const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

    useEffect(() => {
        const load = async () => {
            const [{ categories }, { user }] = await Promise.all([
                GET("/category"),
                GET("/user/profile"),
            ]);

            const filteredCategories = (categories ?? []).filter(
                (c: { name: string }) => c.name !== "Sem Categoria"
            );

            setCategories(filteredCategories);
            setSelectedCategoryIds(
                user?.categories
                    ?.filter((c: { name: string }) => c.name !== "Sem Categoria")
                    .map((c: { id: string }) => c.id) ?? []
            );
        };

        load();
    }, [GET]);

    const toggleCategory = async (categoryId: string) => {
        const previous = selectedCategoryIds;
        const isSelected = previous.includes(categoryId);

        if (isSelected && previous.length === 1) return;

        const updated = isSelected
            ? previous.filter(id => id !== categoryId)
            : [...previous, categoryId];

        setSelectedCategoryIds(updated);

        try {
            await PUT("/user/categories", { categoryIds: updated });
        } catch (error) {
            console.error("Erro ao atualizar categorias:", error);
            setSelectedCategoryIds(previous);
        }
    };

    return (
        <CategorySection>
            <Text>Categorias</Text>
            <CategoryList>
                {categories.map(category => (
                    <CategoryItem
                        key={category.id}
                        $active={selectedCategoryIds.includes(category.id)}
                        onClick={() => toggleCategory(category.id)}
                    >
                        {category.name}
                    </CategoryItem>
                ))}
            </CategoryList>
        </CategorySection>
    );
}
