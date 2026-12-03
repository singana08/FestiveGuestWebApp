// Copies every table of a storage account to JSON-lines files, and puts one back.
//   node table-backup.cjs backup  <account> <dir>
//   node table-backup.cjs restore <account> <file.jsonl> <table>
// Signs in with the Azure CLI's login. Each value keeps its type ({ value, type }), so a restore is exact.
// Restore writes into the table you name: restore into a new table first and check it before touching live data.
const fs = require('fs');
const path = require('path');
const { TableServiceClient, TableClient } = require('@azure/data-tables');
const { AzureCliCredential } = require('@azure/identity');

const [mode, account, target, table] = process.argv.slice(2);
const url = `https://${account}.table.core.windows.net`;
const cred = new AzureCliCredential();
const SKIP = /^AzureFunctionsDiagnosticEvents/; // the Functions host's own logs, not data

async function backup() {
  fs.mkdirSync(target, { recursive: true });
  const counts = {};
  for await (const t of new TableServiceClient(url, cred).listTables()) {
    if (SKIP.test(t.name)) continue;
    const rows = [];
    for await (const e of new TableClient(url, t.name, cred).listEntities({ disableTypeConversion: true })) {
      rows.push(JSON.stringify(e));
    }
    fs.writeFileSync(path.join(target, `${t.name}.jsonl`), rows.join('\n'));
    counts[t.name] = rows.length;
  }
  fs.writeFileSync(path.join(target, '_counts.json'), JSON.stringify(counts, null, 2));
  console.log(counts);
}

async function restore() {
  const client = new TableClient(url, table, cred);
  await client.createTable(); // no-op if it exists
  let n = 0;
  for (const line of fs.readFileSync(target, 'utf8').split('\n').filter(Boolean)) {
    const { etag, timestamp, ...entity } = JSON.parse(line); // both are set by the service
    await client.upsertEntity(entity, 'Replace');
    n++;
  }
  console.log(`${n} rows into ${table}`);
}

(mode === 'backup' ? backup() : mode === 'restore' ? restore() : Promise.reject(new Error('mode: backup | restore')))
  .catch((e) => { console.error(e.message); process.exit(1); });
