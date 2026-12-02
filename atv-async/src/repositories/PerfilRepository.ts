import fs from "fs";
import { Perfil } from "../models/Perfil";

export class PerfilRepository {
	constructor(private dbFilePath: string) { }


	private readPerfis(): Perfil[] {
		try {
			const fileContent = fs.readFileSync(this.dbFilePath, "utf-8");

			if (fileContent.trim() === "") {
				return [];
			}

			const rawData = JSON.parse(fileContent);

			const isArray = Array.isArray(rawData);

			if (!isArray) {
				return [];
			}

			return rawData.map(p => new Perfil(p.nome, p.editorDeTexto, p.chaOuCafe));

		} catch (error: any) {

			if (error.code === "ENOENT") {
				return [];
			}

			throw error;
		}
	}

	public save(novoPerfil: Perfil): void {
		console.log("Verificando banco de dados...");
		const perfisAtuais = this.readPerfis();

		const perfilExistente = perfisAtuais.find(
			(perfil) => perfil.nome.toLowerCase() === novoPerfil.nome.toLowerCase()
		);

		if (perfilExistente) {
			throw new Error(`O nome '${novoPerfil.nome}' já está cadastrado.`);
		}

		perfisAtuais.push(novoPerfil);
		const novoConteudo = JSON.stringify(perfisAtuais, null, 2);
		fs.writeFileSync(this.dbFilePath, novoConteudo, "utf-8");
	}
}
