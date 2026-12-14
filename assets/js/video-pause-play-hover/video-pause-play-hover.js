// Works page cards: play a card's video thumbnail on hover/touch, pause it on leave,
// and make the whole card a link to its project page.
window.onload=function(){

	const cards = document.getElementsByClassName('portfolio-wrap');

	for(let i = 0; i < cards.length; i++){

		const link = cards[i].getElementsByTagName('a')[0];
		if(link){
			cards[i].addEventListener('click', function(){window.location = link.getAttribute("href");}, false);
		}

		// Cards with an image or a temporary tile instead of a video only get the click handler.
		const video = cards[i].getElementsByTagName('video')[0];
		if(!video){
			continue;
		}

		cards[i].addEventListener('mouseover', function(){video.play();}, false);
		cards[i].addEventListener('mouseout', function(){video.pause();}, false);
		cards[i].addEventListener('touchstart', function(){video.play();}, false);
		cards[i].addEventListener('touchend', function(){video.pause();}, false);
	}
}
