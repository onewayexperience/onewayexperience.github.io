
(() => {
  if (document.getElementById("oneway-cat-paw")) return;

  const style = document.createElement("style");

  style.textContent = `
    #oneway-cat-paw {
      position: fixed;
      top: 325px;
      right: -12px;
      width: clamp(85px, 19vw, 125px);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transform: translate(110%, 20%) rotate(-25deg);
      transform-origin: bottom right;
      animation: onewayCatGreeting 5s ease-in-out 2s 2;
      animation-fill-mode: both;
      will-change: transform, opacity;
    }

    #oneway-cat-paw img {
      display: block;
      width: 100%;
      height: auto;
    }

    @keyframes onewayCatGreeting {
      0%, 18% {
        opacity: 0;
        transform: translate(110%, 20%) rotate(-25deg);
      }

      30%, 62% {
        opacity: 1;
        transform: translate(0, 0) rotate(-25deg);
      }

      78%, 100% {
        opacity: 0;
        transform: translate(110%, 20%) rotate(-25deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #oneway-cat-paw {
        display: none;
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  const paw = document.createElement("div");
  paw.id = "oneway-cat-paw";

  const image = document.createElement("img");
  image.src = "cat-paw-transparent.webp";
  image.alt = "";

  paw.appendChild(image);
  document.body.appendChild(paw);
})();
