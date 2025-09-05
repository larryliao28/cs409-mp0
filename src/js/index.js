/* Your JS here. */
console.log('Hello World!')

function change(color) {
  document.querySelector(".personal-info").style.background = color;
}

window.change = change; 