const container = document.getElementById("container")
const btn = document.querySelector("button")
const input = document.getElementById("number")

btn.addEventListener("click", function (e) {
  let value = Number(input.value)
  let validNumber = isValidNumber(value)
  if (validNumber === true) {
    container.innerHTML = '';
    const size = 100 / value;
    for (let i = 0; i < value; i++) {
      for (let j = 0; j < value; j++) {
        const div = document.createElement("div")
        div.style.flexBasis = `${size}%`;
        container.append(div)
      }
    }
  } else {
    alert("Please enter a number less than or equal to 100")

  }
})

function isValidNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value <= 100 && value >= 1;
}
container.addEventListener("mouseover", function (e) {
  if (e.target !== container) {
    e.target.style.backgroundColor = "black";
    let current = Number(e.target.style.opacity)
    e.target.style.opacity = current + 0.1;
  }
});
