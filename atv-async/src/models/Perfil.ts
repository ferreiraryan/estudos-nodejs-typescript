export class Perfil {
	constructor(
		public nome: string,
		public editorDeTexto: "vscode" | "nano" | "nvim",
		public chaOuCafe: "cha" | "cafe",

	) { }
}
