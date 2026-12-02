import inquirer from "inquirer";
import { Perfil } from "./models/Perfil";
import { PerfilRepository } from "./repositories/PerfilRepository";
import Choices from "inquirer/lib/objects/choices";

export class InteractiveCli {
	constructor(private perfilRepository: PerfilRepository) { }

	public async run(): Promise<void> {
		try {
			console.log("Bem-vindo ao Criador de Perfil Interativo!");

			const perguntas = [
				{ type: "input", name: "nome", message: "Qual é o seu nome?", /*...*/ },
				{ type: "list", name: "editorDeTexto", message: "Qual é o seu editor de texto favorito?", choices: ["vscode", "nano", "nvim"] },
				{ type: "list", name: "chaOuCafe", message: "Você gosta de café ou cha?", choices: ["cafe", "cha"] },
			] as const;

			const respostas = await inquirer.prompt(perguntas as any);

			const novoPerfil = new Perfil(
				respostas.nome,
				respostas.editorDeTexto,
				respostas.chaOuCafe
			);

			console.log("\n--- Perfil Criado ---");
			console.log(novoPerfil);
			console.log("---------------------\n");

			this.perfilRepository.save(novoPerfil);

			console.log("✅ Perfil inserido com sucesso!");

		} catch (erro: unknown) {

			if (erro instanceof Error) {
				console.error(`Erro: ${erro.message}`);
			} else {
				console.error("Ocorreu um erro desconhecido:", erro);
			}
		}
	}
}
