function changeColor() {
  const colors = ["red", "blue", "green", "orange", "purple", "black"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.getElementById("colorBox").style.backgroundColor = randomColor;
}
