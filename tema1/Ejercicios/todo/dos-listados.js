const ulElements= document.querySelectorAll('div ul#selements');


ulElements.forEach( element =>{
    element.onclick = () => ulElements.classList.toggle('selected');
});