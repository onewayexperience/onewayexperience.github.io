

(() => {
  if (document.getElementById("oneway-cat-paw")) return;

  const style = document.createElement("style");

  style.textContent = `
    #oneway-cat-paw {
      position: fixed;
      top: clamp(105px, 17vh, 165px);
      right: 0;
      width: clamp(85px, 19vw, 125px);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transform: translateX(105%);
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
        transform: translateX(105%);
      }

      30% {
        opacity: 1;
        transform: translateX(0);
      }

      62% {
        opacity: 1;
        transform: translateX(0);
      }

      78%, 100% {
        opacity: 0;
        transform: translateX(105%);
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
