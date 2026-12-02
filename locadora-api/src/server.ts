import express, { Request, Response } from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import { promises as fs } from "fs";

interface Filme {
  id: string;
  titulo: string;
  diretor: string;
  ano: number;
  disponivel: boolean;
}

const app = express();
const PORT = 3001;
const DB_PATH = "./database/filmes.json";

app.use(cors());
app.use(express.json());

const loadFilmes = async (): Promise<Filme[]> => {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    throw error;
  }
};

const saveFilmes = async (filmes: Filme[]): Promise<void> => {
  await fs.writeFile(DB_PATH, JSON.stringify(filmes, null, 2), "utf-8");
};

//lógica para retornar a lista de filmes
app.get("/filmes", async (req: Request, res: Response) => {
  try {
    let filmes = await loadFilmes();
    const searchTerm = req.query.search as string;

    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      filmes = filmes.filter(
        (filme) =>
          filme.titulo.toLowerCase().includes(lowerCaseSearch) ||
          filme.diretor.toLowerCase().includes(lowerCaseSearch)
      );
    }

    res.status(200).json(filmes);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar filmes." });
  }
});

app.post("/filmes", async (req: Request, res: Response) => {
  // TODO: Implementar a lógica para adicionar um novo filme
  // - Obtenha os dados do corpo da requisição (req.body)
  // - Valide os dados e crie um novo objeto de filme com um UUID
  // - Salve o novo array de filmes no JSON
  try {

    const { titulo, diretor, ano } = req.body;

    if (titulo == null || diretor == null || ano == null) {
      res.status(422).json({ message: "O campo não pode ser nulo" });
      return
    }

    const novoFilme: Filme = {
      id: uuidv4(),
      titulo,
      diretor,
      ano,
      disponivel: true
    }
    console.log(novoFilme.id)
    const filmes = await loadFilmes();

    filmes.push(novoFilme)
    await saveFilmes(filmes)

    res.status(200).json({ message: "Filme adicionado com sucesso!" });

  } catch (error) {

    res.status(500).json({ message: "Erro ao salvar o filme." });
  }

});

app.put("/filmes/:id", async (req: Request, res: Response) => {
  // TODO: Implementar a lógica para editar um filme
  // - Obtenha o ID da URL e os dados atualizados do corpo da requisição
  // - Encontre o filme, atualize-o e salve as alterações
  try {
    const { id } = req.params

    const filmes = await loadFilmes()

    const index = filmes.findIndex(filme => filme.id === id)

    if (index === -1) {
      return res.status(404).json({ message: 'Filme não encontrado' })
    }

    filmes[index].titulo = req.body.titulo

    await saveFilmes(filmes)

    res.status(200).json({ message: `Filme com ID ${id} deletado com sucesso.` })

  } catch (error) {

    res.status(500).json({ message: "Erro ao editar o filme." });
  }
});

app.delete("/filmes/:id", async (req: Request, res: Response) => {
  // TODO: Implementar a lógica para deletar um filme
  // - Obtenha o ID da URL, encontre e remova o filme do array
  // - Salve o novo array de filmes
  try {
    const { id } = req.params

    const filmes = await loadFilmes()

    const index = filmes.findIndex(filme => filme.id === id)

    if (index === -1) {
      return res.status(404).json({ message: 'Filme não encontrado' })
    }

    filmes.splice(index, 1)

    await saveFilmes(filmes)

    res.status(200).json({ message: `Filme com ID ${id} deletado com sucesso.` })

  } catch (error) {

    res.status(500).json({ message: "Erro ao deletar o filme." });
  }
});

app.put("/filmes/alugar/:id", async (req: Request, res: Response) => {
  // TODO: Implementar a lógica para alugar um filme
  // - Obtenha o ID da URL, encontre o filme e mude seu status `disponivel` para `false`
  try {
    const { id } = req.params

    const filmes = await loadFilmes()

    const index = filmes.findIndex(filme => filme.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'Filme não encontrado' });
    }
    filmes[index].disponivel = false;
    await saveFilmes(filmes)
    res.status(200).json({ message: "Filme alugado." });

  } catch (error) {

    res.status(500).json({ message: "Erro ao alugar o filme." });
  }
});

app.put("/filmes/devolver/:id", async (req: Request, res: Response) => {
  // TODO: Implementar a lógica para devolver um filme
  // - Obtenha o ID da URL, encontre o filme e mude seu status `disponivel` para `true`
  try {
    const { id } = req.params

    const filmes = await loadFilmes()

    const index = filmes.findIndex(filme => filme.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'Filme não encontrado' });
    }
    filmes[index].disponivel = true;
    await saveFilmes(filmes)
    res.status(200).json({ message: "Filme devolvido." });

  } catch (error) {

    res.status(500).json({ message: "Erro ao devolver o filme." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
