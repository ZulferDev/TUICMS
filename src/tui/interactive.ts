import { loadConfig } from '../config/loadConfig.js';
import { buildContentIndex, type ContentEntry } from '../content/contentIndex.js';
import { getGitStatus, type GitStatusSummary } from '../git/status.js';
import { renderDashboard } from './screens/DashboardScreen.js';
import { renderContentList } from './screens/ContentListScreen.js';
import { renderChatHelp } from './screens/ChatScreen.js';

type Screen = 'dashboard' | 'content' | 'git' | 'chat' | 'help';

interface InteractiveState {
  screen: Screen;
  entries: ContentEntry[];
  git: GitStatusSummary;
  message?: string;
}

export async function runInteractiveApp(projectRoot = process.cwd()): Promise<void> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    const config = await loadConfig(projectRoot);
    const entries = await buildContentIndex(projectRoot, config);
    const git = await getGitStatus(projectRoot);
    console.log(renderDashboard(entries, `${git.current ?? 'unknown'}: ${git.files.length} changed`));
    return;
  }

  const state: InteractiveState = {
    screen: 'dashboard',
    entries: [],
    git: { files: [] },
    message: 'Tekan ? untuk bantuan, q untuk keluar.'
  };

  const refresh = async () => {
    const config = await loadConfig(projectRoot);
    state.entries = await buildContentIndex(projectRoot, config);
    state.git = await getGitStatus(projectRoot);
    render(state);
  };

  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding('utf8');

  await refresh();

  process.stdin.on('data', async (chunk: string) => {
    const key = chunk.toString();
    if (key === '\u0003' || key.toLowerCase() === 'q') {
      shutdown();
      return;
    }

    if (key === 'd') state.screen = 'dashboard';
    else if (key === 'l' || key === 'e') state.screen = 'content';
    else if (key === 'g') state.screen = 'git';
    else if (key === 'a' || key === 'c') state.screen = 'chat';
    else if (key === '?') state.screen = 'help';
    else if (key === 'r') state.message = 'Data direfresh.';
    else state.message = `Shortcut tidak dikenal: ${JSON.stringify(key)}. Tekan ? untuk bantuan.`;

    if (key === 'r') await refresh();
    else render(state);
  });
}

function render(state: InteractiveState): void {
  clearScreen();
  const gitSummary = `${state.git.current ?? 'unknown'}: ${state.git.files.length} changed`;
  console.log(header(state.screen));
  if (state.screen === 'dashboard') console.log(renderDashboard(state.entries, gitSummary));
  if (state.screen === 'content') console.log(renderContentList(state.entries));
  if (state.screen === 'git') console.log(renderGitPanel(state.git));
  if (state.screen === 'chat') console.log(renderChatHelp());
  if (state.screen === 'help') console.log(renderHelp());
  console.log('\n' + footer(state.message));
  state.message = undefined;
}

function header(screen: Screen): string {
  return `TUICMS Interactive TUI — ${screen.toUpperCase()}\n` + '─'.repeat(64);
}

function footer(message?: string): string {
  return [
    '─'.repeat(64),
    '[d] Dashboard  [l/e] Content  [g] Git  [a/c] AI Chat  [r] Refresh  [?] Help  [q] Quit',
    message ? `Status: ${message}` : ''
  ].filter(Boolean).join('\n');
}

function renderGitPanel(git: GitStatusSummary): string {
  const files = git.files.length === 0 ? ['Working tree clean.'] : git.files;
  return [`Branch: ${git.current ?? 'unknown'}`, 'Changed files:', ...files.map((file) => `  ${file}`)].join('\n');
}

function renderHelp(): string {
  return [
    'Bantuan shortcut TUICMS:',
    '- d: buka dashboard',
    '- l atau e: buka daftar konten/editor list',
    '- g: buka panel Git status',
    '- a atau c: buka panel AI Chat command',
    '- r: refresh konten dan status Git',
    '- q atau Ctrl+C: keluar dari aplikasi',
    '',
    'Catatan: command pembuatan konten masih tersedia melalui `bun dev new --title ... --slug ...`.'
  ].join('\n');
}

function clearScreen(): void {
  process.stdout.write('\x1Bc');
}

function shutdown(): void {
  process.stdin.setRawMode(false);
  process.stdin.pause();
  clearScreen();
  console.log('TUICMS ditutup.');
}
