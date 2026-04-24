import 'bootstrap/dist/css/bootstrap.css';
import './style.css';
import genreList from './genreList';

document.getElementById("maingame").addEventListener("click", function() { localStorage.setItem('mode', 'main') })
document.getElementById("random").addEventListener("click", function() { localStorage.setItem('mode', 'random') })
document.getElementById("timed").addEventListener("click", function() { localStorage.setItem('mode', 'timed') })
// sends gamemode information cross-page

if (localStorage.getItem('difficulty') == null){
	localStorage.setItem('difficulty', 2)
	// sets default difficulty selection as normal
}
for (let i = 0; i < genreList.length; i++) {
	if (localStorage.getItem(genreList[i]) == null) { localStorage.setItem(genreList[i], true); console.log("set")}
	// sets all genres to on by default
}


var winStar = document.createElement('span')
winStar.innerHTML = "★";

if (localStorage.getItem('wonNormal') == 'yes'){document.getElementById("normalTitle").appendChild(winStar)}
if (localStorage.getItem('wonRandEasy') == 'yes'){winStar.className = "green"; document.getElementById("timedTitle").appendChild(winStar)}
if (localStorage.getItem('wonRandNorm') == 'yes'){winStar.className = "yellow"; document.getElementById("timedTitle").appendChild(winStar)}
if (localStorage.getItem('wonRandHard') == 'yes'){winStar.className = "red"; document.getElementById("timedTitle").appendChild(winStar)}
if (localStorage.getItem('wonTimeEasy') == 'yes'){winStar.className = "green"; document.getElementById("timedTitle").appendChild(winStar)}
if (localStorage.getItem('wonTimeNorm') == 'yes'){winStar.className = "yellow"; document.getElementById("timedTitle").appendChild(winStar)}
if (localStorage.getItem('wonTimeHard') == 'yes'){winStar.className = "red"; document.getElementById("timedTitle").appendChild(winStar)}

// a little marker on the main menu for what you've accomplished! 
