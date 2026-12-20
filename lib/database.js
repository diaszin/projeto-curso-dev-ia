import { Client } from "pg";

// SSL só nos ambientes da Vercel: homologação (preview) e produção.
// Com POSTGRES_CA, valida o certificado do servidor com essa CA; sem ela,
// usa as CAs padrão do Node. O banco local (Docker) não usa SSL.
function getSSLConfig() {
  const sslEnvironments = ["preview", "production"];
  if (!sslEnvironments.includes(process.env.VERCEL_ENV)) {
    return false;
  }

  if (process.env.POSTGRES_CA) {
    return { ca: process.env.POSTGRES_CA };
  }

  return true;
}

// Abre uma conexão, roda a query e fecha a conexão em seguida.
export async function query(text, values) {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: getSSLConfig(),
  });

  await client.connect();
  try {
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
