import { InteractiveCli } from "./InteractiveCli";
import { PerfilRepository } from "./repositories/PerfilRepository";

const dbPath = `src/database/database.json`;

const perfilRepository = new PerfilRepository(dbPath);

const cli = new InteractiveCli(perfilRepository);
cli.run();
