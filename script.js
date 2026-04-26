const container = document.getElementById("container")
const btn = document.querySelector("button")
const input = document.getElementById("number")


btn.addEventListener("click", function (e) {
  let value = Number(input.value)
  const size = 100 / value;
  let validNumber = isValidNumber(value)
  if (validNumber === true) {
    for (let i = 0; i < value; i++) {
      for (let j = 0; j < value; j++) {
        const div = document.createElement("div")
        div.style.flexBasis = `${size}%`;
        container.append(div)
      }
    }
  } else {
    alert("Please enter a number less than 100")
  }
})

function isValidNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value <= 100;
}