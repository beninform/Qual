
function setFavicon() {
    const fav = document.getElementById('favicon');

    if (window.location.hostname === 'localhost') {
        fav.setAttribute('href', 'img/S-icon-grey.png');
    } else {
        fav.setAttribute('href', 'img/S-icon-16.png');
    }    
}

function boo() {
	console.log('boo function called');
}