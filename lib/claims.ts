/**
 * Where data is stored and processed: ONE switch, so the site never claims more than is true.
 *
 * false (safe wording): only what is verified in the project docs (START-HAR §5, 2026-11-27):
 *   - meeting content is kept on the user's own device,
 *   - the server database (account, plan, minutes) is in the EU (Supabase, Ireland),
 *   - speech-to-text is done by the Swedish company Berget AI.
 *   Meeting summaries still go to OpenAI (USA) until `ai-chat` is moved to Berget, so
 *   "processed in Sweden/EU" must NOT be shown yet.
 *
 * true: ON in the draft (Gabriel's decision 2026-12-01: the site is not released before this is verified).
 *   DO NOT release the site until ALL of these are done and verified (otherwise set this back to false):
 *   1. `ai-chat` runs on Berget (Gemma) and the OpenAI key is revoked (old app versions too),
 *   2. Edge Functions pinned with x-region (EU) and checked via x-sb-edge-region,
 *   3. Berget has confirmed in writing: DPA, location Sweden, sub-processors,
 *   4. Privacy policy and terms are rewritten (they still name OpenAI today).
 */
export const DATA_IN_SWEDEN_EU_VERIFIED = true
