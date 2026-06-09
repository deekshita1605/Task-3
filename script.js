let images = [
  "https://picsum.photos/id/1015/400/250",
  "https://picsum.photos/id/1016/400/250",
  "https://picsum.photos/id/1018/400/250"
];

let index = 0;

function next() {
  index = (index + 1) % images.length;
  document.getElementById("slider").src = images[index];
}

function prev() {
  index = (index - 1 + images.length) % images.length;
  document.getElementById("slider").src = images[index];
}

function getJoke() {
  document.getElementById("joke").textContent =
    "Why don't scientists trust atoms? Because they make up everything!";
}