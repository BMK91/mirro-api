const API_BASE = `${process.env.API_URL || 'http://localhost:4000'}/api/v1`;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
const TOTAL_OBJECTS = Number(process.env.COUNT || 2000);
const CONCURRENCY = Number(process.env.CONCURRENCY || 25);
const TYPES = ['sticky', 'rect', 'ellipse', 'text', 'frame'];
async function main() {
    console.log(`Creating eval session at ${API_BASE}/eval/session ...`);
    const sessionRes = await fetch(`${API_BASE}/eval/session`, { method: 'POST' });
    if (!sessionRes.ok) {
        throw new Error(`Failed to create eval session (${sessionRes.status}): ${await sessionRes.text()}`);
    }
    const { board_id, owner_token, viewer_token } = (await sessionRes.json());
    console.log(`Inserting ${TOTAL_OBJECTS} objects (concurrency=${CONCURRENCY}) ...`);
    const startInsert = performance.now();
    const cols = Math.ceil(Math.sqrt(TOTAL_OBJECTS));
    let created = 0;
    for (let i = 0; i < TOTAL_OBJECTS; i += CONCURRENCY) {
        const batch = [];
        const end = Math.min(i + CONCURRENCY, TOTAL_OBJECTS);
        for (let idx = i; idx < end; idx++) {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const type = TYPES[idx % TYPES.length];
            batch.push(fetch(`${API_BASE}/boards/${board_id}/objects`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${owner_token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type,
                    x: col * 240,
                    y: row * 160,
                    w: type === 'frame' ? 220 : 180,
                    h: type === 'frame' ? 140 : 100,
                    text: `Item ${idx + 1}`,
                }),
            }).then((r) => {
                if (!r.ok)
                    throw new Error(`POST failed (${r.status}) at index ${idx}`);
                created++;
            }));
        }
        await Promise.all(batch);
    }
    const insertMs = performance.now() - startInsert;
    const opsPerSec = Math.round((created / insertMs) * 1000);
    const startGet = performance.now();
    const getRes = await fetch(`${API_BASE}/boards/${board_id}/objects`, {
        headers: { Authorization: `Bearer ${viewer_token}` },
    });
    const rawBody = await getRes.text();
    const getMs = performance.now() - startGet;
    const parsed = JSON.parse(rawBody);
    console.log('\n--- 2K Benchmark Results ---');
    console.log(`Board ID:      ${board_id}`);
    console.log(`Created:       ${created} objects in ${insertMs.toFixed(0)} ms (${opsPerSec} obj/s)`);
    console.log(`GET Load:      ${parsed.objects.length} objects in ${getMs.toFixed(0)} ms (${(rawBody.length / 1024).toFixed(1)} KB)`);
    console.log(`Open in app:   ${CLIENT_URL}/board/${board_id}`);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
export {};
