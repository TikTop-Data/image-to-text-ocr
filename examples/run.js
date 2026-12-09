// Run the Actor on examples/input.json and print the first rows. Needs: npm install apify-client
const { ApifyClient } = require('apify-client');
const fs = require('node:fs');
const path = require('node:path');

const ACTOR = 'redfoxscout/ocr-pdf-image-text';

async function main() {
    const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
    const input = JSON.parse(fs.readFileSync(path.join(__dirname, 'input.json'), 'utf8'));
    const run = await client.actor(ACTOR).call(input);
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log(`${items.length} rows, run ${run.id}, status ${run.status}`);
    console.log(JSON.stringify(items.slice(0, 3), null, 2));
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
