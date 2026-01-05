#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const process = require('node:process');
const readline = require('node:readline/promises');
const degit = require('degit');

const DEFAULT_PROJECT_NAME = 'my-docs';
const TEMPLATE_REPO_PRIMARY = '01mvp/01mvp-docs-starter';
const TEMPLATE_REPO_FALLBACK = 'https://cnb.cool/01mvp/01mvp-docs-starter';

const HELP_TEXT = `
create-01mvp-docs-starter

Usage:
  npm create 01mvp-docs-starter@latest [project-name] [options]

Options:
  -f, --force    Overwrite target directory if not empty
  -y, --yes      Use defaults and skip prompts
  -h, --help     Show this help message
`.trim();

function isValidPackageName(name) {
  return /^(?:@[a-z0-9-*~][a-z0-9-*~./]*\/)?[a-z0-9-~][a-z0-9-~.]*$/.test(
    name
  );
}

function toValidPackageName(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/^[._]/, '')
    .replace(/[^a-z0-9-~]/g, '-');
}

function emptyDir(dir) {
  for (const entry of fs.readdirSync(dir)) {
    if (entry === '.git') {
      continue;
    }
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
  }
}

function detectPackageManager() {
  const userAgent = process.env.npm_config_user_agent || '';
  if (userAgent.startsWith('pnpm')) return 'pnpm';
  if (userAgent.startsWith('yarn')) return 'yarn';
  if (userAgent.startsWith('bun')) return 'bun';
  return 'npm';
}

async function main() {
  const args = process.argv.slice(2);
  let projectName;
  let force = false;
  let yes = false;

  for (const arg of args) {
    if (arg === '-h' || arg === '--help') {
      console.log(HELP_TEXT);
      return;
    }
    if (arg === '-f' || arg === '--force') {
      force = true;
      continue;
    }
    if (arg === '-y' || arg === '--yes') {
      yes = true;
      continue;
    }
    if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    }
    if (!projectName) {
      projectName = arg;
    }
  }

  let rl;
  const prompt = async (question) => {
    if (!rl) {
      rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });
    }
    return (await rl.question(question)).trim();
  };

  try {
    if (!projectName) {
      if (yes) {
        projectName = DEFAULT_PROJECT_NAME;
      } else {
        const answer = await prompt(
          `Project name (${DEFAULT_PROJECT_NAME}): `
        );
        projectName = answer || DEFAULT_PROJECT_NAME;
      }
    }

    const useCurrentDir = projectName === '.' || projectName === './';
    const targetDir = useCurrentDir
      ? process.cwd()
      : path.resolve(process.cwd(), projectName);
    const displayName = useCurrentDir
      ? path.basename(process.cwd())
      : projectName;

    if (fs.existsSync(targetDir) && !fs.statSync(targetDir).isDirectory()) {
      throw new Error(
        `Target path "${displayName}" exists and is not a directory.`
      );
    }

    if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
      if (force) {
        emptyDir(targetDir);
      } else if (yes) {
        throw new Error(
          `Target directory "${displayName}" is not empty. Use --force to overwrite.`
        );
      } else {
        const answer = await prompt(
          `Target directory "${displayName}" is not empty. Overwrite? (y/N): `
        );
        if (!/^y(es)?$/i.test(answer)) {
          console.log('Aborted.');
          return;
        }
        emptyDir(targetDir);
      }
    }

    console.log('Scaffolding 01MVP Docs Starter...');

    const cloneFromRepo = async (repo) => {
      const emitter = degit(repo, {
        cache: false,
        force: true,
        verbose: false,
      });
      await emitter.clone(targetDir);
    };

    try {
      await cloneFromRepo(TEMPLATE_REPO_PRIMARY);
    } catch (error) {
      console.warn(
        'GitHub download failed, retrying with CNB mirror...'
      );
      try {
        await cloneFromRepo(TEMPLATE_REPO_FALLBACK);
      } catch (fallbackError) {
        const primaryMessage = error?.message || String(error);
        const fallbackMessage =
          fallbackError?.message || String(fallbackError);
        throw new Error(
          `Failed to download template from GitHub and CNB.\nGitHub: ${primaryMessage}\nCNB: ${fallbackMessage}`
        );
      }
    }

    const toolingDir = path.join(targetDir, 'packages', 'create-01mvp-docs-starter');
    if (fs.existsSync(toolingDir)) {
      fs.rmSync(toolingDir, { recursive: true, force: true });
      const packagesDir = path.join(targetDir, 'packages');
      if (fs.existsSync(packagesDir) && fs.readdirSync(packagesDir).length === 0) {
        fs.rmdirSync(packagesDir);
      }
    }

    const packageJsonPath = path.join(targetDir, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const candidate = isValidPackageName(displayName)
        ? displayName
        : toValidPackageName(displayName);

      if (candidate && isValidPackageName(candidate)) {
        pkg.name = candidate;
        fs.writeFileSync(
          packageJsonPath,
          JSON.stringify(pkg, null, 2) + '\n'
        );
      }
    }

    const pm = detectPackageManager();
    const devCommand = pm === 'npm' ? 'npm run dev' : `${pm} dev`;

    console.log('');
    console.log('Done. Next steps:');
    console.log(`  cd ${useCurrentDir ? '.' : projectName}`);
    console.log(`  ${pm} install`);
    console.log(`  ${devCommand}`);
  } finally {
    if (rl) {
      rl.close();
    }
  }
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error(error?.message || error);
    process.exit(1);
  });
