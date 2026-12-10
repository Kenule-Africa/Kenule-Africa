// Apply one migration file from backend/migrations over DATABASE_URL.
// Usage: npm run db:migrate -- 003_waitlist_lists.sql
//
// Supabase's direct host (db.<ref>.supabase.co) is IPv6-only. On networks without IPv6
// the script falls back to Supabase's IPv4 connection pooler (session mode, port 5432),
// trying each pooler region with the same credentials until one accepts the project.
// Set SUPABASE_POOLER_HOST (for example aws-0-eu-west-2.pooler.supabase.com) to skip the search.
// Each migration manages its own transaction (begin/commit) and is written to be re-runnable.
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import pg from "pg";

const file = process.argv[2];
if (!file || basename(file) !== file || !file.endsWith(".sql")) {
  console.error("Name a migration file in backend/migrations, for example: npm run db:migrate -- 003_waitlist_lists.sql");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL in .env before running migrations.");
  process.exit(1);
}

const sql = await readFile(join(import.meta.dirname, "..", "migrations", file), "utf8");
const direct = new URL(process.env.DATABASE_URL);
const ref = direct.hostname.match(/^db\.([a-z0-9]+)\.supabase\.co$/)?.[1];

const REGIONS = [
  "eu-west-2", "eu-west-1", "eu-central-1", "eu-west-3", "eu-north-1", "eu-central-2",
  "us-east-1", "us-east-2", "us-west-1", "us-west-2", "ca-central-1", "sa-east-1",
  "ap-south-1", "ap-southeast-1", "ap-southeast-2", "ap-northeast-1", "ap-northeast-2", "ap-east-1",
  "me-central-1", "af-south-1",
];

function candidates() {
  const list = [{ label: "direct", config: { connectionString: process.env.DATABASE_URL } }];
  if (!ref) return list;
  const base = {
    user: `postgres.${ref}`,
    password: decodeURIComponent(direct.password),
    database: direct.pathname.slice(1) || "postgres",
    port: 5432,
  };
  const hosts = process.env.SUPABASE_POOLER_HOST
    ? [process.env.SUPABASE_POOLER_HOST]
    : ["aws-0", "aws-1"].flatMap((prefix) => REGIONS.map((region) => `${prefix}-${region}.pooler.supabase.com`));
  return [...list, ...hosts.map((host) => ({ label: host, config: { ...base, host } }))];
}

async function connect(config) {
  const client = new pg.Client({ ...config, connectionTimeoutMillis: 10000, query_timeout: 60000, ssl: { rejectUnauthorized: false } });
  await client.connect();
  return client;
}

let client;
for (const { label, config } of candidates()) {
  try {
    client = await connect(config);
    console.log(`Connected via ${label}.`);
    break;
  } catch (error) {
    // Wrong pooler region: "Tenant or user not found". Unreachable host: ENOTFOUND/ETIMEDOUT.
    if (label === "direct" || /tenant or user not found|ENOTFOUND|ETIMEDOUT|ECONNREFUSED|timeout/i.test(error.message)) continue;
    console.error(`Connection via ${label} failed: ${error.message}`);
    process.exit(1);
  }
}
if (!client) {
  console.error("Could not reach the database directly or through any Supabase pooler region. Set SUPABASE_POOLER_HOST, or run the SQL in the Supabase SQL Editor.");
  process.exit(1);
}

try {
  await client.query(sql);
  console.log(`Applied ${file}.`);
} catch (error) {
  await client.query("rollback").catch(() => {});
  console.error(`Migration ${file} failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
