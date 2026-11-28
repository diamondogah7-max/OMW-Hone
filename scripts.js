
// OMW MUSIC WORLDWIDE

console.log("Welcome to OMW Music Worldwide!");

// Welcome message
window.addEventListener("load", function() {
    console.log("OMW application loaded successfully.");
});

// Explore music button
const exploreButton = document.querySelector(".btn");

if (exploreButton) {
    exploreButton.addEventListener("click", function() {
        console.log("Welcome to OMW Music Library!");
    });
}

// Manage music playback
const audioPlayers = document.querySelectorAll("audio");

audioPlayers.forEach(function(player) {

    player.addEventListener("play", function() {

        audioPlayers.forEach(function(otherPlayer) {
            if (otherPlayer !== player) {
                otherPlayer.pause();
            }
        });

    });

});

// Contact section
const contactLink = document.querySelector(
    'a[href^="mailto:"]'
);

if (contactLink) {
    contactLink.addEventListener("click", function() {
        console.log("Opening OMW booking contact.");
    });
}

