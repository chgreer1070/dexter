import { test, expect, describe } from 'bun:test';
import { getApiKeyNameForProvider, getProviderDisplayName } from '../env.js';

describe('provider configuration', () => {
  // Cloud providers exposed in the /model selector that require an API key.
  // ollama runs locally and intentionally has no key.
  const cloudProviders = ['openai', 'anthropic', 'google', 'xai'] as const;

  test.each(cloudProviders)('%s maps to an API key env var', (providerId) => {
    expect(getApiKeyNameForProvider(providerId)).toBeTruthy();
  });

  test('xai maps to XAI_API_KEY with a proper display name', () => {
    expect(getApiKeyNameForProvider('xai')).toBe('XAI_API_KEY');
    expect(getProviderDisplayName('xai')).toBe('xAI');
  });

  test('ollama has no API key env var', () => {
    expect(getApiKeyNameForProvider('ollama')).toBeUndefined();
  });
});
