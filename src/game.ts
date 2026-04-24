import 'bootstrap/dist/css/bootstrap.css';
import './style.css'
import axios from 'axios';
// import questions from './questions.json';
// import scores from './scores.json';
// pre-backend implementation

var questions = [];
const getQuestions = () => {
	return new Promise(resolve => {
		axios.get('http://localhost:3001/questions')
			.then(response => {questions = response.data; resolve('Questions gathered')})
			.catch(error => {console.log(error)})
	});
}

import Modal1 from 'bootstrap/js/dist/modal';
import { Modal } from 'bootstrap';

const questionArray = [];

const mode = localStorage.getItem('mode');
const difficulty = localStorage.getItem('difficulty')

const currentQuestions = [];
let selection = 0;
var timer = 0;
var gameOverType;
var counter = 0;
var score = 0;
var questionNumber = 0;
var name = "Anonymous";

const postScore = () => {
		let highScore = {
		mode: mode,
		name: name,
		score: score,
		difficulty: difficulty
	};
	return new Promise(resolve => {
		axios.post('http://localhost:3001/scores', highScore)
		.then(function (response) {console.log(response)})
		.catch(function (error) {console.log(error)});
	});
}


async function init()
{	
	const response = await getQuestions();
	document.getElementById('popupBG').hidden = true;
	document.getElementById('popupFG').hidden = true;
	document.getElementById('nameInputDiv').hidden = true;
	questions.forEach(loadQuestions);
	const question = document.createElement("h1");
	question.id = "questionName"
	question.innerText = mode
	document.getElementById("question").appendChild(question);
	
	for (let i = 1; i < 5; i++) {
		buttonCreation(i)
	}
	
	if (mode=="main") {startSpeedrunTimer()}
	questionListCreation()
	createQuestion()
}

function createQuestion()
{
	let thisQuestion;
	let imgPath;
	switch(mode) {
		case "main":
			console.log("normal mode");
			thisQuestion = currentQuestions[questionNumber];
			imgPath = "/genre_images/" + currentQuestions[questionNumber].genre.toLowerCase() + "_img.jpg";
			break;
		case "random":
			console.log("random mode");
			selection = RandomInt(currentQuestions.length);
			thisQuestion = currentQuestions[selection];
			imgPath = "/genre_images/" + currentQuestions[selection].genre.toLowerCase() + "_img.jpg";
			break;
		case "timed":
			console.log("timed mode");
			selection = RandomInt(currentQuestions.length);
			thisQuestion = currentQuestions[selection];
			imgPath = "/genre_images/" + currentQuestions[selection].genre.toLowerCase() + "_img.jpg";
			let timerDifficulty = 30;
			switch(parseInt(difficulty)) {
				case 1:
					timerDifficulty -= Math.floor(questionNumber/10)
					if (timerDifficulty <= 15) {timerDifficulty = 15}
				break;
				case 2:
					timerDifficulty -= Math.floor(questionNumber/5)
					if (timerDifficulty <= 12) {timerDifficulty = 12}
				break;
				case 3:
					timerDifficulty -= Math.floor(questionNumber/3)
					if (timerDifficulty <= 8) {timerDifficulty = 8}
				break;
			}
			startTimer(timerDifficulty)
		break;
	}
	document.getElementById('gameBody').style.backgroundImage = 'url('+imgPath+')';
	document.getElementById("questionName").innerText = "Q" + (questionNumber+1) + ".: " + thisQuestion['question'];
	for (let i = 1; i < 5; i++) {
		let buttonId = String.fromCharCode(64+i);
		let buttonText = buttonId + ": " + thisQuestion[buttonId];
		document.getElementById(buttonId).innerText = buttonText;
		document.getElementById(buttonId).removeEventListener("click", answerCorrect);
		document.getElementById(buttonId).removeEventListener("click", endGame);
		if (thisQuestion['answer'] == buttonId) {
			document.getElementById(buttonId).addEventListener("click", answerCorrect);
		} else {
			document.getElementById(buttonId).addEventListener("click", endGame);
		}
	}
}

function startTimer(starttime)
{
	counter = starttime;
	document.getElementById("timer").innerText = counter;
	// due to setInterval starting with the delay instead of the execution, had to run the inner code once outside of it. Unclean, but works.
	timer = setInterval(function() {
		if (counter <= 0) {
			counter = 0
			console.log("timed out")
			gameOverType = "timeout"
			endGame()
		}
		document.getElementById("timer").innerText = counter
		counter = Math.round((counter-0.1) * 10) / 10
	}, 100);
}

function startSpeedrunTimer()
{
	timer = setInterval(function() {
		document.getElementById("timer").innerText = counter
		counter = Math.round((counter+0.1) * 10) / 10
	}, 100);
}

function answerCorrect()
{
	console.log('correct') 
	if (mode == "main"){
		if (questionNumber == 14){
			console.log('win')
			localStorage.setItem('wonNormal', 'yes')
			gameOverType = "wonNormal"
			endGame()
		} else {
			questionNumber++
			createQuestion()
		}
	} else {
		score += ((50*(difficulty*2)-1) + questionNumber*3 + counter + 1 + Math.floor(questionNumber/3))
		clearInterval(timer);
		questionNumber++
		if (currentQuestions.length > 1) {
			currentQuestions.splice(selection, 1);
			createQuestion()
		} else {
			console.log('no more questions')
		}
		if (mode == 'random' && difficulty == 1 && questionNumber == 250){localStorage.setItem('wonRandEasy', 'yes')}
		if (mode == 'random' && difficulty == 2 && questionNumber == 100){localStorage.setItem('wonRandNorm', 'yes')}
		if (mode == 'random' && difficulty == 3 && questionNumber == 50){localStorage.setItem('wonRandHard', 'yes')}
		if (mode == 'timed' && difficulty == 1 && score == 10000){localStorage.setItem('wonTimeEasy', 'yes')}
		if (mode == 'timed' && difficulty == 2 && score == 20000){localStorage.setItem('wonTimeNorm', 'yes')}
		if (mode == 'timed' && difficulty == 3 && score == 40000){localStorage.setItem('wonTimeHard', 'yes')}
		// Admittedly inelegant, but nested if statements seemed even worse.
	}
	// behavior is similar enough in random modes to group them as the else default
}

function endGame()
{
	console.log('game over')
		for (let i = 1; i < 5; i++) {
		let buttonId = String.fromCharCode(64+i);
		document.getElementById(buttonId).removeEventListener("click", answerCorrect);
		document.getElementById(buttonId).removeEventListener("click", endGame);
	}
	document.getElementById("popupBG").hidden = false;
	document.getElementById("popupFG").hidden = false;
	if (mode != 'main' || gameOverType == 'wonNormal'){
		document.getElementById('nameInputDiv').hidden = false;
		document.getElementById("exitButton").addEventListener("click", submitScore);
	} else {document.getElementById("exitButton").addEventListener("click", function() { window.location.href = "index.html" })}
	clearInterval(timer)
	switch(gameOverType) {
		case 'timeout':
			document.getElementById("popupText").innerText = "Sajnos kifutott az időböl!"
		break;
		case 'wonNormal':
			document.getElementById("popupText").innerText = "Sikeresen válaszolt az összes kérdésre!"
		break;
		default:
			document.getElementById("popupText").innerText = "Sajnos rosszul válaszolt!"
	}
}

async function submitScore()
{
	switch(mode) {
		case "main":
			score = counter
		break;
		case "random":
			score = questionNumber
		break;
	}
	let nameTemp = document.getElementById('nameInput').value
	if (nameTemp!= "") {name = nameTemp}
	const response = await postScore()
	.then(window.location.href = "index.html")
}

function questionListCreation()
{
	switch(mode) {
		case "main":
			for (let i = 1; i <= 15; i++) {
				let j = i
				// J is necessary incase a category lacks questions of certain difficulty; defaults to lower difficulty
				let tempList = [];
				let noneCheck = false;
				let dupeCheck = false;
				let picked;
				while (!noneCheck) {
					questionArray.forEach((item, index) => {
							if (item.difficulty == j) {tempList.push(item); noneCheck = true;}
					})
					while (!dupeCheck) {
						let lengthCheck = tempList.length;
						if (lengthCheck == 0) {noneCheck = false; break;}
						picked = RandomInt(tempList.length-1)
						currentQuestions.forEach((item, index) => {
							if (item == tempList[picked]){
								tempList.splice(picked, picked+1);
							}
						})
						if (lengthCheck == tempList.length) {dupeCheck = true;}
					}
					if (noneCheck) {currentQuestions.push(tempList[picked])} else {j -= 1}
				}
			}
			break;
		default:
			// defaults to non main mode
			questionArray.forEach((item, index) => {
				if (Math.floor((item.difficulty-1)/5) == difficulty-1)
				currentQuestions.push(item);
			})
		break;
	};
	
}

function loadQuestions(item, index)
{
	let loadGenre = item.genre;
	if (localStorage.getItem(loadGenre) == "true") {questionArray.push(item)}
}

function buttonCreation(x)
{
	const button = document.createElement("button");
	button.id = String.fromCharCode(64+x);
	button.innerText = String.fromCharCode(64+x) + ": lorem ipsum"
	document.getElementById("answers").appendChild(button);
}

function RandomInt(max)
{
	return Math.floor(Math.random() * max);
}

document.addEventListener("DOMContentLoaded", init);