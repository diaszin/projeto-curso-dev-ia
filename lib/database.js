import { Client } from "pg";

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "::1", "[::1]"];

// SSL para bancos remotos (ex.: Neon na Vercel). Com POSTGRES_CA, valida o
// certificado do servidor com essa CA; sem ela, usa as CAs padrão do Node.
// Bancos locais (Docker) não usam SSL.
function getSSLConfig(connectionString) {
  if (process.env.POSTGRES_CA) {
    return { ca: process.env.POSTGRES_CA };
  }

  const { hostname } = new URL(connectionString);
  return !LOCAL_HOSTS.includes(hostname);
}

// Abre uma conexão, roda a query e fecha a conexão em seguida.
export async function query(text, values) {
  const connectionString = process.env.DATABASE_URL;
  const client = new Client({
    connectionString,
    ssl: getSSLConfig(connectionString),
  });

  await client.connect();
  try {
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
