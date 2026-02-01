const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <h1 style="text-align:center;color:#ff4d6d;">
      No darval zodoh bsin kkk!!! 💖💖💖<br>
      Zunduu zunduu ih hairtai shv! 🌹
    </h1>
  `;
});