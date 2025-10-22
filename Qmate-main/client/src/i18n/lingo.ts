let lingoInstance: any | null = null;

const apiKey = import.meta.env.VITE_LINGO_API_KEY as string | undefined;
let warnedNoKey = false;
let warnedNoSdk = false;

async function getLingo() {
	if (lingoInstance) return lingoInstance;
	try {
		const pkg = 'lingo' + '.' + 'dev';
		// @ts-expect-error dynamic runtime import string
		const mod: any = await import(/* @vite-ignore */ pkg);
		const createLingo = mod.createLingo ?? mod.default?.createLingo ?? mod?.createLingo;
		if (typeof createLingo !== 'function') throw new Error('createLingo not found');
		lingoInstance = createLingo({ apiKey: apiKey ?? '' });
		return lingoInstance;
	} catch (err) {
		if (!warnedNoSdk) {
			console.warn('[Lingo] SDK not available. Install "lingo.dev" to enable translations.', err);
			warnedNoSdk = true;
		}
		return null;
	}
}

export async function translateText(text: string, targetLocale: string, sourceLocale?: string): Promise<string> {
	if (!apiKey) {
		if (!warnedNoKey) {
			console.warn('[Lingo] Missing VITE_LINGO_API_KEY. Add it to client/.env and restart dev server.');
			warnedNoKey = true;
		}
		return text; // no key configured; return original
	}
	const lingo = await getLingo();
	if (!lingo) return text; // sdk unavailable; noop
	try {
		const res = await lingo.translate({ text, target: targetLocale, source: sourceLocale });
		return res?.text ?? text;
	} catch (err) {
		console.warn('[Lingo] translate failed, returning original text.', err);
		return text;
	}
}

export async function detectLanguage(text: string): Promise<string> {
	if (!apiKey) {
		if (!warnedNoKey) {
			console.warn('[Lingo] Missing VITE_LINGO_API_KEY. Add it to client/.env and restart dev server.');
			warnedNoKey = true;
		}
		return 'en';
	}
	const lingo = await getLingo();
	if (!lingo) return 'en';
	try {
		const res = await lingo.detect({ text });
		return res?.language ?? 'en';
	} catch (err) {
		console.warn('[Lingo] detect failed, defaulting to en.', err);
		return 'en';
	}
}
