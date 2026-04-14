const display = document.getElementById("display");
function appedtodisplay(inpute) {
  display.value += inpute;
}
function cleardisplay() {
  display.value = "";
}
function calculate() {
  try {
    display.value = eval(display.vale);
  } catch (error) {
    display.value = "error";
  }
}
