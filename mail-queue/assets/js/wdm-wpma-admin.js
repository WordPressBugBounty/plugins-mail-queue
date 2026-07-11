( function ( $, wpma ) {
	"use strict";

	const $doc = $( document );
	const { restUrl, restNonce } = wpma;

	// select/deselect all table rows
	$doc.on( "click", '.wdm-wpma-select-all', function () {
		const checked = this.checked;
		$( 'table[class*="mail-queue_page"] input[name="id[]"],.wdm-wpma-select-all' ).each( function () {
			this.checked = checked;
		});
	});

	// status/date filters: auto-submit form on change
	function wdmWpmaSubmitFilters ( el ) {
		const form = el.closest( "form" );
		if ( form ) { form.submit(); }
	}
	$doc.on( "change", ".wdm-wpma-autofilter", function () {
		wdmWpmaSubmitFilters( this );
	});
	// search: submit on Enter via JS, not native (native would fire bulk "Apply", the first submit button)
	$doc.on( "keydown", "#wdm-wpma-search-input", function ( e ) {
		if ( e.key === "Enter" ) {
			e.preventDefault();
			wdmWpmaSubmitFilters( this );
		}
	});

	// lazy-load message body on first details open
	$doc.on( "click", '[data-wdm-wpma-list-message-toggle]',function () {
		const $btn = $( this );
		const id = $btn.attr( "data-wdm-wpma-list-message-toggle" );
		$btn.attr( "data-wdm-wpma-list-message-toggle", null );
		$.get( `${restUrl}wpma/v1/message/${id}`, { _wpnonce: restNonce } ).always( function ( response, status ) {
			if ( status === "success" && response.status === "ok" ) {
				$( '[data-wdm-wpma-list-message-content]', $btn.closest( 'details' ) ).html( response.data.html );
			} else {
				const responseData = response.responseJSON || response.data;
				console.log( responseData );
				alert( "There was an error loading the message." );
			}
		});
	});

}) ( jQuery, wpma );
