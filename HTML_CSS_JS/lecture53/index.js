
// function changeText(event){
//     console.log(event);
//     let fpara = document.getElementById('fpara');
//     fpara.textContent="Hello Deep"
// }

// let fpara = document.getElementById('fpara');

// fpara.addEventListener('click', changeText);

// let anchorElement = document.getElementById('fanchor');

// anchorElement.addEventListener('click',function(event){
//     event.preventDefault();
//     anchorElement.textContent='click done bhai';
// });

let paras = document.querySelectorAll('p');

for(let i=0;i<paras.length;i++)
{
    let para = paras[i];
    para.addEventListener('click',function(){
        alert("you have clicked on para: "+(i+1));
    })
}