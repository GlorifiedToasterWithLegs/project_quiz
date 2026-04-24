import 'bootstrap/dist/css/bootstrap.css';
import './style.css'
import axios from 'axios';
// import scores from './scores.json';

var scores = [];
const getScores = () => {
	return new Promise(resolve => {
		axios.get('http://localhost:3001/scores')
			.then(response => {scores = response.data; resolve('Scores gathered')})
			.catch(error => {console.log(error)})
	});
}

const scoreN = [];
const scoreRE = [];
const scoreRN = [];
const scoreRH = [];
const scoreTE = [];
const scoreTN = [];
const scoreTH = [];
// While inelegant, getting the data once and then storing them in pre-separated lists means we only do the math once.

var allScores = {};
var curList = "";

var curMode = "N";
var curDiff = "N";

var page = 0;

async function init()
{
	const response = await getScores();
	scores.forEach(scoreLoader);
	
	document.getElementById("modeSelect").addEventListener("change", modeSend)
	document.getElementById("diffSelect").addEventListener("change", diffSend)
	document.getElementById("lastPage").addEventListener("click", function() { page--; console.log(page); pageButtons() })
	document.getElementById("nextPage").addEventListener("click", function() { page++; console.log(page); pageButtons() })

	scoreN.sort((a, b) => a.score - b.score);
	scoreRE.sort((a, b) => b.score - a.score);
	scoreRN.sort((a, b) => b.score - a.score);
	scoreRH.sort((a, b) => b.score - a.score);
	scoreTE.sort((a, b) => b.score - a.score);
	scoreTN.sort((a, b) => b.score - a.score);
	scoreTH.sort((a, b) => b.score - a.score);
	allScores = {scoreN, scoreRE, scoreRN, scoreRH, scoreTE, scoreTN, scoreTH};
	// Admittedly, this is inelegant. 
	
	modeSend()
}

function scoreLoader(item, index)
{
	switch(item.mode) {
		case "normal":
			scoreN.push(item)
		break;
		case "timed":
			switch(item.difficulty) {
			case 1:
				scoreTE.push(item)
			break;
			case 2:
				scoreTN.push(item)
			break;
			case 3:
				scoreTH.push(item)
			break;
			}
		break;
		case "random":
			switch(item.difficulty) {
			case 1:
				scoreRE.push(item)
			break;
			case 2:
				scoreRN.push(item)
			break;
			case 3:
				scoreRH.push(item)
			break;
			}
		break;
	}
}

function modeSend()
{
	curMode = document.getElementById("modeSelect").value
	if (document.getElementById("modeSelect").value == "N") {
		document.getElementById("diffSelect").disabled = true
		// normal mode has no difficulties, silly!
	}
	else {
		document.getElementById("diffSelect").disabled = false
	}
	page = 0;
	pageButtons()
}

function diffSend()
{
	curDiff = document.getElementById("diffSelect").value
	page = 0;
	pageButtons()
}

function pageButtons()
{
	curList = "score" + document.getElementById("modeSelect").value
	if (document.getElementById("modeSelect").value != "N") {curList += document.getElementById("diffSelect").value} 
	if (page <= 0){document.getElementById("lastPage").disabled = true} else {document.getElementById("lastPage").disabled = false}
	if (page+1 >= (allScores[curList].length/10)){document.getElementById("nextPage").disabled = true} else {document.getElementById("nextPage").disabled = false}
	updateScores()
}


function updateScores()
{
	console.log('updating')
	document.getElementById("scoreTable").innerHTML = "";
	document.getElementById("failSafeTitle").innerHTML = "";
	if (allScores[curList].length > 0){
		for (let i = 0; i < 10; i++) {
			const row = document.createElement("tr");
			const cellr = document.createElement("td");
			cellr.innerText = i+page*10+1
			const celln = document.createElement("td");
			celln.innerText = allScores[curList][i+page*10].name
			const cells = document.createElement("td");
			cells.innerText = allScores[curList][i+page*10].score
			row.appendChild(cellr)
			row.appendChild(celln)
			row.appendChild(cells)
			document.getElementById("scoreTable").appendChild(row);
		}
	} else {
		document.getElementById("failSafeTitle").innerHTML = "Nincsenek rekordok!"
	}
}


document.addEventListener("DOMContentLoaded", init);