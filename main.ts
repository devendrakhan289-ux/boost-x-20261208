import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

interface PostsPayload {
  posts: string[];
}

const POST_URL_PATTERN =
  /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:[^/\s]+|i\/web)\/status\/\d+(?:[?#].*)?$/;

function resolveDirectories(): { sourceDir: string; outputDir: string } {
  const sourceDir = process.env.MAKEFUN_BOT_DIR ?? import.meta.dirname;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  return { sourceDir, outputDir };
}

function readAndValidatePosts(sourcePath: string): Buffer {
  if (!existsSync(sourcePath)) {
    throw new Error(`Missing POSTS.json at ${sourcePath}`);
  }

  const rawBytes = readFileSync(sourcePath);
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBytes.toString('utf8'));
  } catch (err) {
    throw new Error(`Invalid JSON in ${sourcePath}: ${(err as Error).message}`);
  }

  if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as PostsPayload).posts)) {
    throw new Error(`Invalid POSTS.json structure in ${sourcePath}: expected {"posts": [...]}`);
  }

  const { posts } = parsed as PostsPayload;
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(`Invalid POSTS.json in ${sourcePath}: expected between 1 and 4 post URLs, got ${posts.length}`);
  }

  for (const entry of posts) {
    if (typeof entry !== 'string' || !POST_URL_PATTERN.test(entry)) {
      throw new Error(`Invalid X post URL in ${sourcePath}: ${String(entry)}`);
    }
  }

  return rawBytes;
}

function main(): void {
  const { sourceDir, outputDir } = resolveDirectories();
  const sourcePath = join(sourceDir, 'POSTS.json');
  const destPath = join(outputDir, 'POSTS.json');

  try {
    const payloadBytes = readAndValidatePosts(sourcePath);
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(destPath, payloadBytes);
    console.log(`Wrote ${payloadBytes.length} bytes to ${destPath}`);
  } catch (err) {
    console.error(`Error: ${(err as Error).message}`);
    process.exit(1);
  }
}

main();
