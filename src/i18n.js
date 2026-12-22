// Interface language and translations. To add a language, add a file in
// i18n/ with every message key, and register it below.

import en from './i18n/en.js';
import fr from './i18n/fr.js';

export var messages = { en: en, fr: fr };

// The interface language follows the user's MediaWiki setting, English otherwise.
export var lang = messages[ mw.config.get( 'wgUserLanguage' ) ] ? mw.config.get( 'wgUserLanguage' ) : 'en';

// Text of a { en, fr, … } object (used by the checklist data) in the
// interface language, English otherwise.
export function tr( text ) {
	return text ? ( text[ lang ] || text.en || '' ) : '';
}

export function registerMessages() {
	mw.messages.set( messages[ lang ] );
}
