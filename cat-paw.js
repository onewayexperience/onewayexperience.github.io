
(() => {
  if (document.getElementById("oneway-cat-paw")) return;

  const style = document.createElement("style");

  style.textContent = `
    #oneway-cat-paw {
      position: fixed;
      right: -3px;
      bottom: 55px;
      width: clamp(85px, 17vw, 135px);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transform: translate(100%, 25%);
      mix-blend-mode: screen;
      animation: onewayCatGreeting 10s ease-in-out 2s infinite;
      will-change: transform, opacity;
    }

    #oneway-cat-paw img {
      display: block;
      width: 100%;
      height: auto;
      background: transparent;
      mix-blend-mode: screen;
    }

    @keyframes onewayCatGreeting {
      0%, 10% {
        opacity: 0;
        transform: translate(100%, 25%);
      }

      16%, 36% {
        opacity: 1;
        transform: translate(0, 0);
      }

      43%, 100% {
        opacity: 0;
        transform: translate(100%, 25%);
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


