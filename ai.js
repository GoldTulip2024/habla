/* =========================================================
   AI HELPER – talks to Claude using YOUR API key.
   Loaded only when you use an AI feature (needs internet).
   Uses the official Anthropic TypeScript/JavaScript SDK.
   ========================================================= */
import Anthropic from './anthropic-sdk.js'; // official Anthropic SDK v1.25.0, bundled for the browser

// Models that support automatic server-side fallback if a request is declined.
const FALLBACK_MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5'];

export async function ask({ apiKey, model, system, messages, maxTokens, schema, effort }) {
  // The key stays on your phone; the SDK sends it straight to Anthropic.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 });
  const params = {
    model: model || 'claude-opus-5-5',
    max_tokens: maxTokens || 4000,
    system,
    messages,
    // Chat and short explanations don't need deep reasoning – keep it quick & cheap.
    output_config: { effort: effort || 'low' }
  };
  // Structured output: the reply is guaranteed to be JSON matching this schema (used for test grading)
  if (schema) params.output_config.format = { type: 'json_schema', schema };
  let resp;
  try {
    if (FALLBACK_MODELS.includes(params.model)) {
      resp = await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    } else {
      resp = await client.messages.create(params);
    }
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) throw new Error('That API key was not accepted. Check it in Settings (it starts with sk-ant-).');
    if (err instanceof Anthropic.PermissionDeniedError) throw new Error('This key doesn\'t have permission to use that model.');
    if (err instanceof Anthropic.NotFoundError) throw new Error('That model isn\'t available on your account. Pick another model in Settings.');
    if (err instanceof Anthropic.RateLimitError) throw new Error('Too many requests right now – wait a minute and try again.');
    if (err instanceof Anthropic.APIConnectionError) throw new Error('Could not reach the AI service. Check your internet connection.');
    if (err instanceof Anthropic.APIError) {
      const m = (err.error && err.error.error && err.error.error.message) || err.message || '';
      if (/credit|balance|billing/i.test(m)) throw new Error('Your Anthropic account is out of credit. Add credit at console.anthropic.com.');
      throw new Error('AI error (' + (err.status || '?') + '): ' + m);
    }
    throw new Error('AI error: ' + (err && err.message ? err.message : err));
  }
  if (resp.stop_reason === 'refusal') throw new Error('The AI declined to answer that one. Try rephrasing.');
  const text = (resp.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  if (!text) throw new Error('The AI returned an empty answer. Try again.');
  if (resp.stop_reason === 'max_tokens') throw new Error('The answer was cut off. Please try again.');
  if (schema) {
    try { return JSON.parse(text); } catch (e) { throw new Error('The AI grade came back in the wrong format. Please try again.'); }
  }
  return text;
}
