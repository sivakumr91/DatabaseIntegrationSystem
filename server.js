// Server entry point.

const path = require('path');

// Load .env here (tooling blocks reading .env via read_file, but runtime can load it).
// If .env is missing, users can set env vars externally.
try {
  // eslint-disable-next-line import/no-extraneous-dependencies
  require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });
} catch (_e) {
  // dotenv is optional for production-like runs
}

const env = require('./config/environment');
const app = require('./app');

app.listen(env.SERVER_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${env.SERVER_PORT}`);
});

