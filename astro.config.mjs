// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Dominio del cliente: la LP va en la raíz, en el hosting normal de GoDaddy (ver public/.htaccess)
	site: 'https://supermaterialesregiomontanos.com',
	// Una sola página: el CSS en línea evita una petición que bloquea el primer render
	build: { inlineStylesheets: 'always' },
});
