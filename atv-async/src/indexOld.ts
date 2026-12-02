import fs from "fs";
import inquirer from "inquirer";


interface Perfil {
	nome: string;
	linguagem: "JavaScript" | "Python" | "Java" | "C#" | "Outra";
	gostaDeCafe: boolean;
}

function salvarPerfil(novoPerfil: Perfil): void {
	console.log("Verificando banco de dados...");

	const dbFile: string = `src/database/database.json`;

	let perfisDoBanco: Perfil[] = [];

	try {
		const conteudoDoArquivo = fs.readFileSync(dbFile, "utf-8");
		perfisDoBanco = JSON.parse(conteudoDoArquivo);
	} catch (erro: any) {
		if (erro.code !== "ENOENT") {
			throw erro;
		}
	}

	const perfilExistente = perfisDoBanco.find(
		(perfil) => perfil.nome.toLowerCase() === novoPerfil.nome.toLowerCase()
	);

	if (perfilExistente) {
		throw new Error(`O nome '${novoPerfil.nome}' já está cadastrado.`);
	}

	perfisDoBanco.push(novoPerfil);
	const novoConteudo = JSON.stringify(perfisDoBanco, null, 2);
	fs.writeFileSync(dbFile, novoConteudo, "utf-8");

	console.log("✅ Perfil inserido com sucesso!");
}

async function run(): Promise<void> {
	try {
		console.log("Bem-vindo ao Criador de Perfil Interativo!");

		const perguntas = [
			{
				type: "input",
				name: "nome",
				message: "Qual é o seu nome?",
				validate: (input: string): boolean | string => {
					if (input.trim() === "") {
						return "Por favor, digite um nome.";
					}
					return true;
				},
			},
			{
				type: "list",
				name: "linguagem",
				message: "Qual é a sua linguagem de programação preferida?",
				choices: ["JavaScript", "Python", "Java", "C#", "Outra"],
			},
			{
				type: "confirm",
				name: "gostaDeCafe",
				message: "Você gosta de café?",
				default: true,
			},
		] as const;

		const respostas = await inquirer.prompt<Perfil>(perguntas as any);

		console.log("\n--- Perfil Criado ---");
		console.log(respostas);
		console.log("---------------------\n");

		salvarPerfil(respostas);
	} catch (erro: unknown) {
		if (erro instanceof Error) {
			console.error(`❌ Erro: ${erro.message}`);
		} else {
			console.error("Ocorreu um erro desconhecido:", erro);
		}
	}
}

run();
