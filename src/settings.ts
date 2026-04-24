import 'bootstrap/dist/css/bootstrap.css';
import './style.css';

import genreList from './genreList.ts';

function init()
{	
	/**
	 * Set up genre sliders dynamically; allows future expansion if more genres were to be added.
	 */
	document.getElementById("genresliders").innerHTML = "";
	for (let i = 0; i < genreList.length; i++) {
		if (localStorage.getItem(genreList[i]) == null) { localStorage.setItem(genreList[i], true)}
		const row = document.createElement("tr");
		const celln = document.createElement("td");
		celln.innerText = genreList[i]
		const cells = document.createElement("td");
		const container = document.createElement("label");
		container.classList.add("switch");
		container.id = "container";
		const slider = document.createElement("input");
		slider.type = "checkbox";
		slider.id = genreList[i] + "_slider";
		slider.addEventListener('click', func);
		slider.checked = localStorage.getItem(genreList[i]) == "true" ? true : false
		const span = document.createElement("span");
		span.classList.add("slider", "round");
		container.appendChild(slider);
		container.appendChild(span);
		cells.appendChild(container)
		row.appendChild(celln)
		row.appendChild(cells)
		document.getElementById("genresliders").appendChild(row);
	}
	document.getElementById("diffSelect").addEventListener("change", diffSend)
	if (document.getElementById("diffSelect").value != localStorage.getItem('difficulty')){
		document.getElementById("diffSelect").value = localStorage.getItem('difficulty')
	}
	
});

function func()
{
	for (let i = 0; i < genreList.length; i++) {
		const sliderfunc = document.getElementById(genreList[i] + "_slider")! as HTMLInputElement;
		let val = sliderfunc.checked;
		localStorage.setItem(genreList[i], val);
	}
	// updates the genre list
}

function diffSend()
{
	localStorage.setItem('difficulty', document.getElementById("diffSelect").value)
	// update difficulty value
}

document.addEventListener("DOMContentLoaded", init);