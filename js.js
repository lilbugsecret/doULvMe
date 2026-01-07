let no = document.getElementById("no");

no.addEventListener("mouseover", () => {
  let x = Math.random() * (window.innerWidth - 70);
  let y = Math.random() * (window.innerHeight - 70);

  no.style.left = x + "px";
  no.style.top = y + "px";
});

const yesIdo = () => {
  alert("I love you too! <3");
};
