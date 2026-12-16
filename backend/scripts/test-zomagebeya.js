// Checks the ZomaGebeya key settings (ZOMAGEBEYA_... in .env). Records no install.
//   server:  docker compose exec backend npm run test:zomagebeya
//   local:   npm run build && npm run test:zomagebeya
const { ZomaGebeyaClient } = require('../dist/gateway/zomagebeya.client');

try {
  process.loadEnvFile(); // local .env; in Docker the variables are already set
} catch {
  // no .env file
}

(async () => {
  const client = ZomaGebeyaClient.fromEnv();
  const res = await client.testConnection();
  console.log(`${client.packageName}: ${res.status} ${res.body}`);
  process.exitCode = res.status === 200 ? 0 : 1;
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
