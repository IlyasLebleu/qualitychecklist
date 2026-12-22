// Passages of the article that a check points to. Each one keeps a reference
// to its element, so that clicking it in the panel scrolls to it and
// highlights it.

var targets = [];

export function resetPassages() {
	targets = [];
}

// Records an element and returns { id, text } for the panel. `text` defaults
// to the element's own text, shortened.
export function passage( el, text ) {
	targets.push( el );
	var clean = ( text || el.textContent ).replace( /\s+/g, ' ' ).trim();
	return { id: targets.length - 1, text: clean.length > 140 ? clean.slice( 0, 137 ) + '…' : clean };
}

export function clearHighlight() {
	Array.prototype.forEach.call( document.querySelectorAll( '.qualitychecklist-highlight' ), function ( el ) {
		// The following classes are used here:
		// * qualitychecklist-highlight
		el.classList.remove( 'qualitychecklist-highlight' );
	} );
}

export function highlight( id ) {
	clearHighlight();
	var el = targets[ id ];
	el.scrollIntoView( { behavior: 'smooth', block: 'center' } );
	// The following classes are used here:
	// * qualitychecklist-highlight
	el.classList.add( 'qualitychecklist-highlight' );
}
