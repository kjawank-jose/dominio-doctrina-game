import { Client } from 'pg';
import iconv from 'iconv-lite';

async function fixScripturesEncoding() {
  const client = new Client({
    user: 'postgres',               // tu usuario de PostgreSQL
    host: 'localhost',               // servidor
    database: 'dominio_doctrina',    // nombre de tu base de datos
    password: '060675&ypllF',        // tu contraseña
    port: 5432,
  });

  try {
    await client.connect();
    console.log('Conectado a la base de datos');

    // Trae todos los registros
    const res = await client.query('SELECT id, key_phrase, full_text FROM scripture');

    for (const row of res.rows) {
      // Convierte de LATIN1 a UTF8
      const fixedKeyPhrase = Buffer.from(row.key_phrase, 'latin1').toString('utf8');
      const fixedFullText = Buffer.from(row.full_text, 'latin1').toString('utf8');

      await client.query(
        'UPDATE scripture SET key_phrase = $1, full_text = $2 WHERE id = $3',
        [fixedKeyPhrase, fixedFullText, row.id]
      );

      console.log(`Actualizado registro ID ${row.id}`);
    }

    console.log('Todas las escrituras fueron corregidas correctamente');
  } catch (error) {
    console.error('Error al corregir escrituras:', error);
  } finally {
    await client.end();
    console.log('Conexión cerrada');
  }
}

// Ejecuta la función
fixScripturesEncoding().catch(console.error);
