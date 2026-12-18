// Production entry for hosts such as Render: fills PUBLIC_URL from the host's own URL
// so same-origin checks and Secure cookies work, then starts the normal server.
process.env.PUBLIC_URL ||= process.env.RENDER_EXTERNAL_URL || '';
if (!process.env.PUBLIC_URL) delete process.env.PUBLIC_URL;
process.env.HOST ||= '0.0.0.0';
await import('./server.mjs');
