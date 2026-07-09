import { loadConfig } from '../config/loadConfig.js';
import { buildContentIndex } from '../content/contentIndex.js';
import { getGitStatus } from '../git/status.js';
import { renderDashboard } from './screens/DashboardScreen.js';

export async function renderApp(projectRoot = process.cwd()): Promise<string> {
  const config = await loadConfig(projectRoot);
  const entries = await buildContentIndex(projectRoot, config);
  const status = await getGitStatus(projectRoot);
  const gitSummary = `${status.current ?? 'unknown'}: ${status.files.length} changed`;
  return renderDashboard(entries, gitSummary);
}
