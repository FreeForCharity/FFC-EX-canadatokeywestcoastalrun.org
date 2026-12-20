jQuery(function( $ ){

	// Smooth menu jumps. The bundled localScroll/scrollTo plugins scroll <body>,
	// which current Chrome ignores, so use the browser's own anchor scrolling.
	document.documentElement.style.scrollBehavior = 'smooth';

	// Image Section Height
	var windowHeight = $( window ).height();

	$( '.image-section' ) .css({'height': windowHeight +'px'});
		
	$( window ).resize(function(){
	
		var windowHeight = $( window ).height();
	
		$( '.image-section' ) .css({'height': windowHeight +'px'});
	
	});

});