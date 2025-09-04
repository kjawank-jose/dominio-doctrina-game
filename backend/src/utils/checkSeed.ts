// src/utils/checkSeed.ts
import dotenv from "dotenv";
import { Pool } from "pg";
import { scriptureData } from "./seedData"; // ruta relativa; ajusta si es necesario

dotenv.config();

function normalizeRef(r: string) {
  if (!r) return "";
  return r
    .replace(/\s+/g, " ")
    .replace(/–/g, "-")       // en-dash → dash
    .replace(/\u200B/g, "")   // zero-width
    .trim()
    .toLowerCase();
}

async function main() {
  const DATABASE_URL =
    process.env.DATABASE_URL ||
    `postgresql://${process.env.PG_USER || "postgres"}:${process.env.PG_PASS || ""}@${process.env.PG_HOST || "localhost"}:${process.env.PG_PORT || 5432}/${process.env.PG_DB || "dominio_doctrina"}`;

  const pool = new Pool({ connectionString: DATABASE_URL });

  const client = await pool.connect();
  try {
    console.log("Conectando a la BD →", DATABASE_URL.split("@").pop());
    const dbRes = await client.query("SELECT id, book, reference FROM scripture ORDER BY id");
    const dbRows = dbRes.rows;
    console.log("DB count:", dbRows.length);

    const seedRefs = scriptureData.map(s => normalizeRef(s.reference || ""));
    const seedRefSet = new Set(seedRefs);

    // Map DB normalized ref -> rows
    const dbByRef = new Map<string, Array<{ id:number, book:string, reference:string }>>();
    for (const r of dbRows) {
      const nr = normalizeRef(r.reference || "");
      if (!dbByRef.has(nr)) dbByRef.set(nr, []);
      dbByRef.get(nr)!.push(r);
    }

    // 1) registros en DB que NO están en el seed -> extras
    const extras = dbRows.filter(r => !seedRefSet.has(normalizeRef(r.reference || "")));

    // 2) registros en seed que NO están en DB -> faltantes
    const missing = scriptureData
      .map(s => s.reference)
      .filter(ref => !dbByRef.has(normalizeRef(ref || "")));

    // 3) duplicados en DB (por reference)
    const duplicates: Array<{ reference: string; ids: number[] }> = [];
    for (const [nr, rows] of dbByRef.entries()) {
      if (rows.length > 1) duplicates.push({ reference: rows[0].reference, ids: rows.map(r => r.id) });
    }

    console.log("\n=== Resumen ===");
    console.log("Seed (archivo) count:", scriptureData.length);
    console.log("DB count:", dbRows.length);
    console.log("Faltantes en DB (seed -> DB):", missing.length);
    console.log("Extras en DB (no están en seed):", extras.length);
    console.log("Referencias duplicadas en DB:", duplicates.length);

    if (duplicates.length) {
      console.log("\nDuplicados (reference => ids):");
      duplicates.forEach(d => console.log(`- ${d.reference} => [${d.ids.join(", ")}]`));
    }

    if (extras.length) {
      console.log("\nRegistros EXTRA en la BD (id, book, reference):");
      extras.forEach(r => console.log(`- ${r.id} | ${r.book} | ${r.reference}`));
    }

    if (missing.length) {
      console.log("\nReferencias del seed que NO están en la BD (faltan):");
      missing.forEach(ref => console.log(`- ${ref}`));
    }

    // Si pasado --delete, eliminamos los extras
    if (process.argv.includes("--delete-extras") && extras.length) {
      const ids = extras.map(e => e.id);
      console.log("\nEliminando EXTRAS de la BD: ids =", ids);
      await client.query("DELETE FROM scripture WHERE id = ANY($1)", [ids]);
      console.log("Eliminados.");
    } else if (extras.length) {
      console.log("\nSi quieres borrarlos automáticamente, vuelve a ejecutar:");
      console.log("npx ts-node src/utils/checkSeed.ts --delete-extras");
    }

  } catch (err) {
    console.error("Error:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
