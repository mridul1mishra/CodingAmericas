// Works out who a visit came from. It is a best guess: a bot can pretend to be a browser.

const NAMED_BOTS = [
  ['Meta (Facebook)', /meta-|facebookexternalhit|facebot|facebookcatalog/i],
  ['OpenAI', /gptbot|oai-searchbot|chatgpt-user/i],
  ['Anthropic', /claudebot|claude-user|claude-searchbot|anthropic-ai/i],
  ['Perplexity', /perplexity/i],
  ['Googlebot', /googlebot|google-inspectiontool|googleother|storebot-google|adsbot-google/i],
  ['Bing', /bingbot|bingpreview|adidxbot/i],
  ['DuckDuckGo', /duckduckbot|duckassistbot/i],
  ['Applebot', /applebot/i],
  ['Petal (Huawei)', /petalbot/i],
  ['SEO tool', /ahrefs|semrush|mj12bot|dotbot|rogerbot|screaming frog|serpstat|dataforseo/i],
];
const OTHER_BOT =
  /bot\b|bot\/|crawl|spider|slurp|scrap|headless|lighthouse|screenshot|preview|monitor|uptime|curl|wget|python|go-http|okhttp|axios|node-fetch|java\/|libwww|httpclient/i;

// Addresses this site never uses, which attackers try on every site.
const PROBE =
  /\.(php\d?|aspx?|jsp|cgi|env|sql|bak|ini|ya?ml|log|zip|tar|gz|pem|key)\b|\/\.(env|git|aws|ssh|svn|ds_store|vscode)|wp-(admin|login|content|includes|json)|xmlrpc|phpmyadmin|cgi-bin|\/etc\/passwd|\.\.\/|<script|union\s+select/i;

/** Returns { kind: 'human' | 'bot' | 'suspicious', bot: name or null }. */
export function classify(userAgent, path) {
  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    // Keep the raw path when it is not valid encoding.
  }
  const named = NAMED_BOTS.find(([, pattern]) => pattern.test(userAgent))?.[0];
  if (PROBE.test(path) || PROBE.test(decoded) || !userAgent.trim()) {
    return { kind: 'suspicious', bot: named ?? null };
  }
  if (named) return { kind: 'bot', bot: named };
  if (OTHER_BOT.test(userAgent)) return { kind: 'bot', bot: 'Other bot' };
  return { kind: 'human', bot: null };
}
