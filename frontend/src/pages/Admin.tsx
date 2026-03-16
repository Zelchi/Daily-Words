import { styled } from 'styled-components';
import { useState, useEffect } from 'react';
import { useApi } from '../hooks/useAPI';
import { useAdmin } from '../hooks/useAdmin';

const Container = styled.div`
    height: 100%;
    width: 100%;
    overflow-y: auto;
    scrollbar-gutter: stable both-edges;
    background-color: var(--background);
    padding: 40px 20px;
`;

const Content = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
`;

const Title = styled.h1`
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    color: var(--text);
    text-align: center;
    margin-bottom: 20px;
`;

const Section = styled.section`
    background-color: var(--foreground);
    
    border-radius: 6px;
    padding: 20px;
`;

const SectionTitle = styled.h2`
    font-size: clamp(1.2rem, 2vw, 1.8rem);
    color: var(--primary);
    margin-bottom: 15px;
`;

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 15px;
`;

const Card = styled.div`
    background-color: var(--background);
    
    border-radius: 6px;
    padding: 15px;
`;

const Button = styled.button`
    background-color: var(--primary);
    color: var(--text);
    border: none;
    
    border-radius: 6px;
    padding: 10px 20px;
    cursor: pointer;
    font-size: 1rem;
    transition: opacity 0.2s;

    &:hover {
        opacity: 0.8;
    }
`;

const Input = styled.input`
    width: 100%;
    padding: 10px;
    
    border-radius: 6px;
    margin-bottom: 10px;
    font-size: 1rem;
`;

const TextArea = styled.textarea`
    width: 100%;
    padding: 10px;
    
    border-radius: 6px;
    margin-bottom: 10px;
    font-size: 1rem;
    min-height: 100px;
    resize: vertical;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
`;

const Select = styled.select`
    width: 100%;
    padding: 10px;
    
    border-radius: 6px;
    margin-bottom: 10px;
    font-size: 1rem;
`;

const ErrorMessage = styled.div`
    color: red;
    text-align: center;
    font-size: 1.2rem;
    padding: 20px;
`;

export default () => {
    const { GET, POST, DELETE } = useApi();
    const { isAdmin, loading: adminLoading } = useAdmin();
    const [phrases, setPhrases] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [newPhrase, setNewPhrase] = useState({
        title: '',
        content: '',
        author: '',
        source: '',
        date: '',
        categoryId: ''
    });

    const [newCategory, setNewCategory] = useState({ name: '' });

    useEffect(() => {
        if (!adminLoading && isAdmin) {
            fetchData();
        }
    }, [adminLoading, isAdmin]);

    const fetchData = async () => {
        try {
            const [phrasesData, categoriesData, usersData] = await Promise.all([
                GET('/admin/phrases'),
                GET('/admin/categories'),
                GET('/admin/users')
            ]);
            setPhrases(phrasesData.phrases || []);
            setCategories(categoriesData.categories || []);
            setUsers(usersData.users || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePhrase = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await POST('/admin/phrases', newPhrase);
            setNewPhrase({ title: '', content: '', author: '', source: '', date: '', categoryId: '' });
            fetchData();
        } catch (error) {
            console.error('Error creating phrase:', error);
        }
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await POST('/admin/categories', newCategory);
            setNewCategory({ name: '' });
            fetchData();
        } catch (error) {
            console.error('Error creating category:', error);
        }
    };

    const handleDeletePhrase = async (id: string) => {
        if (confirm('Tem certeza que deseja deletar esta frase?')) {
            try {
                await DELETE(`/admin/phrases/${id}`);
                fetchData();
            } catch (error) {
                console.error('Error deleting phrase:', error);
            }
        }
    };

    if (adminLoading || loading) {
        return <Container><Title>Carregando...</Title></Container>;
    }

    if (!isAdmin) {
        return <Container><ErrorMessage>Acesso negado. Apenas administradores.</ErrorMessage></Container>;
    }

    return (
        <Container>
            <Content>
                <Title>Painel de Administração</Title>

                <Section>
                    <SectionTitle>Criar Nova Frase</SectionTitle>
                    <Form onSubmit={handleCreatePhrase}>
                        <Input
                            placeholder="Título"
                            value={newPhrase.title}
                            onChange={(e) => setNewPhrase({ ...newPhrase, title: e.target.value })}
                            required
                        />
                        <TextArea
                            placeholder="Conteúdo"
                            value={newPhrase.content}
                            onChange={(e) => setNewPhrase({ ...newPhrase, content: e.target.value })}
                            required
                        />
                        <Input
                            placeholder="Autor"
                            value={newPhrase.author}
                            onChange={(e) => setNewPhrase({ ...newPhrase, author: e.target.value })}
                            required
                        />
                        <Input
                            placeholder="Fonte"
                            value={newPhrase.source}
                            onChange={(e) => setNewPhrase({ ...newPhrase, source: e.target.value })}
                            required
                        />
                        <Input
                            type="date"
                            value={newPhrase.date}
                            onChange={(e) => setNewPhrase({ ...newPhrase, date: e.target.value })}
                            required
                        />
                        <Select
                            value={newPhrase.categoryId}
                            onChange={(e) => setNewPhrase({ ...newPhrase, categoryId: e.target.value })}
                            required
                        >
                            <option value="">Selecione uma categoria</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </Select>
                        <Button type="submit">Criar Frase</Button>
                    </Form>
                </Section>

                <Section>
                    <SectionTitle>Criar Nova Categoria</SectionTitle>
                    <Form onSubmit={handleCreateCategory}>
                        <Input
                            placeholder="Nome da categoria"
                            value={newCategory.name}
                            onChange={(e) => setNewCategory({ name: e.target.value })}
                            required
                        />
                        <Button type="submit">Criar Categoria</Button>
                    </Form>
                </Section>

                <Section>
                    <SectionTitle>Frases ({phrases.length})</SectionTitle>
                    <Grid>
                        {phrases.map((phrase) => (
                            <Card key={phrase.id}>
                                <h3>{phrase.title}</h3>
                                <p>{phrase.content.substring(0, 100)}...</p>
                                <p><strong>Autor:</strong> {phrase.author}</p>
                                <Button onClick={() => handleDeletePhrase(phrase.id)}>Deletar</Button>
                            </Card>
                        ))}
                    </Grid>
                </Section>

                <Section>
                    <SectionTitle>Categorias ({categories.length})</SectionTitle>
                    <Grid>
                        {categories.map((category) => (
                            <Card key={category.id}>
                                <h3>{category.name}</h3>
                            </Card>
                        ))}
                    </Grid>
                </Section>

                <Section>
                    <SectionTitle>Usuários ({users.length})</SectionTitle>
                    <Grid>
                        {users.map((user) => (
                            <Card key={user.id}>
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                                <p><strong>Role:</strong> {user.role?.name}</p>
                            </Card>
                        ))}
                    </Grid>
                </Section>
            </Content>
        </Container>
    );
};
