let myDiv = document.querySelector('#myDiv');

let newElement = document.createElement('span');
newElement.textContent = "Love Babbar";   

myDiv.insertAdjacentElement('beforebegin', newElement);
