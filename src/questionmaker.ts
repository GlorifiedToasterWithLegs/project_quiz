import 'bootstrap/dist/css/bootstrap.css';
import './style.css';

import axios from 'axios';

import genreList from './genreList.ts';

let questionObject = {
	question: 'question',
	A: 'ansa',
	B: 'ansb',
	C: 'ansc',
	D: 'ansd',
	answer: 'A',
	genre: 'ÁLTALÁNOS',
	difficulty: 1
};

function init()
{	 
	for (let i = 0; i < genreList.length; i++) {
		const option = document.createElement("option");
		option.id = genreList[i] + "_option";
		option.value = genreList[i];
		option.innerText = genreList[i];
		document.getElementById("questionGenre").appendChild(option);
	}
	for (let i = 1; i <= 15; i++) {
		const option = document.createElement("option");
		option.id = i + "_option";
		option.value = i;
		option.innerText = i;
		document.getElementById("questionDiff").appendChild(option);
	}
	
	document.getElementById("submitQuestion").addEventListener("click", validate )
})
	
const postQuestion = () => {
	return new Promise(resolve => {
		axios.post('http://localhost:3001/questions', questionObject)
		.then(function (response) {console.log(response)})
		.catch(function (error) {console.log(error)});
	});
}
	
async function validate() {
    console.log('validating')
	let errors = 0;
	if (document.getElementById("questionInput").value == ""){console.log('Question Empty!'); errors++} else {questionObject.question = document.getElementById("questionInput").value}
	if (document.getElementById("answerAInput").value == ""){console.log('A Empty!'); errors++} else {questionObject.A = document.getElementById("answerAInput").value}
	if (document.getElementById("answerBInput").value == ""){console.log('B Empty!'); errors++} else {questionObject.B = document.getElementById("answerBInput").value}
	if (document.getElementById("answerCInput").value == ""){console.log('C Empty!'); errors++} else {questionObject.C = document.getElementById("answerCInput").value}
	if (document.getElementById("answerDInput").value == ""){console.log('D Empty!'); errors++} else {questionObject.D = document.getElementById("answerDInput").value}
	if (document.getElementById("answerCorrect").value == "none"){console.log('Correct Empty!'); errors++} else {questionObject.answer = document.getElementById("answerCorrect").value}
	if (document.getElementById("questionGenre").value == "none"){console.log('Genre Empty!'); errors++} else {questionObject.genre = document.getElementById("questionGenre").value}
	if (document.getElementById("questionDiff").value == "none"){console.log('Difficulty Empty!'); errors++} else {questionObject.difficulty = document.getElementById("questionDiff").value}
	console.log(questionObject)
	
	if (errors > 0){
		console.log('invalid form')
	} else {
		const response = await postQuestion()
	}
}

document.addEventListener("DOMContentLoaded", init);