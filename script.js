let aboutButton = document.getElementById('aboutButton');
let timeToVisitButton = document.getElementById('timeToVisitButton');
let attractionsButton = document.getElementById('attractionsButton');


let aboutTab = document.getElementById('aboutTab');
let timeToVisitTab = document.getElementById('timeToVisitTab');
let attractionsTab = document.getElementById('attractionsTab');

// aboutButton.onclick = function() {
//     aboutTab.classList.add('tab-content');
//     timeToVisitTab.classList.remove('tab-content');
//     attractionsTab.classList.remove('tab-content');
// }
// timeToVisitButton.onclick = function() {
//     aboutTab.classList.remove('tab-content');
//     attractionsTab.classList.remove('tab-content');
//     timeToVisitTab.classList.add('tab-content');

// }
// attractionsButton.onclick = function() {
//     aboutTab.classList.remove('tab-content');
//     attractionsTab.classList.add('tab-content');
//     timeToVisitTab.classList.remove('tab-content');

// }


timeToVisitTab.classList.add("d-none");

attractionsTab.classList.add("d-none");



function aboutVaranasi() {

    aboutButton.classList.add("selected-button");

    timeToVisitButton.classList.remove("selected-button");

    attractionsButton.classList.remove("selected-button");



    aboutTab.classList.remove("d-none");

    timeToVisitTab.classList.add("d-none");

    attractionsTab.classList.add("d-none");

}



function timeToVisitVaranasi() {

    aboutButton.classList.remove("selected-button");

    timeToVisitButton.classList.add("selected-button");

    attractionsButton.classList.remove("selected-button");



    aboutTab.classList.add("d-none");

    timeToVisitTab.classList.remove("d-none");

    attractionsTab.classList.add("d-none");

}



function attractionsInVaranasi() {

    aboutButton.classList.remove("selected-button");

    timeToVisitButton.classList.remove("selected-button");

    attractionsButton.classList.add("selected-button");



    aboutTab.classList.add("d-none");

    timeToVisitTab.classList.add("d-none");

    attractionsTab.classList.remove("d-none");

}