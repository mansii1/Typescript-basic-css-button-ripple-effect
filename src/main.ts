import "./style.css";

const buttons = document.querySelectorAll<HTMLButtonElement>(".ripple");

buttons.forEach((button) => {
  button.addEventListener("click", function (e: MouseEvent) {
    const buttonEl = e.currentTarget as HTMLElement;

    const x = e.clientX;
    const y = e.clientY;

    const buttonTop = buttonEl.offsetTop;
    const buttonLeft = buttonEl.offsetLeft;

    const xInside = x - buttonLeft;
    const yInside = y - buttonTop;

    const circle = document.createElement("span");
    circle.classList.add("circle");
    circle.style.top = yInside + "px";
    circle.style.left = xInside + "px";

    buttonEl.appendChild(circle);
  });
});
