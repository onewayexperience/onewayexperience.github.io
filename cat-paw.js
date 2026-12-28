
(() => {
  if (document.getElementById("oneway-cat-paw")) return;

  const style = document.createElement("style");
  style.textContent = `
    #oneway-cat-paw {
      position: fixed;
      right: 0;
      bottom: 0;
      width: clamp(130px, 25vw, 210px);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transform: translate(100%, 35%);
      animation: onewayCatGreeting 10s ease-in-out 2s infinite;
    }

    #oneway-cat-paw img {
      display: block;
      width: 100%;
      height: auto;
    }

    @keyframes onewayCatGreeting {
      0%, 10% {
        opacity: 0;
        transform: translate(100%, 35%);
      }
      16%, 36% {
        opacity: 1;
        transform: translate(0, 0);
      }
      43%, 100% {
        opacity: 0;
        transform: translate(100%, 35%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #oneway-cat-paw { display: none; animation: none; }
    }
  `;
  document.head.appendChild(style);

  const paw = document.createElement("div");
  paw.id = "oneway-cat-paw";

  const image = document.createElement("img");
  image.src = "cat-paw-wave.gif";
  image.alt = "";

  paw.appendChild(image);
  document.body.appendChild(paw);

  const home = document.getElementById("homePage");
  if (home) {
    const observer = new MutationObserver(() => {
      paw.style.display = home.hidden ? "none" : "block";
    });
    observer.observe(home, {
      attributes: true,
      attributeFilter: ["hidden"]
    });
    paw.style.display = home.hidden ? "none" : "block";
  }
})();
