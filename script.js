// Show the hovered or focused picture in the large area
function upDate(previewPic) {
  console.log("upDate: " + previewPic.alt);
  const display = document.getElementById("image");
  display.textContent = previewPic.alt;
  display.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Restore the initial state
function unDo() {
  console.log("unDo");
  const display = document.getElementById("image");
  display.textContent = "Hover over or focus on an image below to display it here.";
  display.style.backgroundImage = "";
}

// Runs on page load: make every picture reachable with the Tab key
function addTabFocus() {
  console.log("Page loaded: addTabFocus triggered");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
