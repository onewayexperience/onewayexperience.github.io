
(() => {
  if (document.getElementById("oneway-cat-paw")) return;

  const style = document.createElement("style");

  style.textContent = `
    #oneway-cat-paw {
      position: fixed;
      top: clamp(140px, 22vh, 190px);
      right: -18px;
      width: clamp(95px, 21vw, 125px);
      z-index: 99999;
      pointer-events: none;
      opacity: 0;
      transform: translateX(110%);
      animation: pawGreeting 5s ease-in-out 2s 2 both;
    }

    #oneway-cat-paw img {
      display: block;
      width: 100%;
      height: auto;
    }

    @keyframes pawGreeting {
      0%, 18% {
        opacity: 0;
        transform: translateX(110%);
      }

      30%, 62% {
        opacity: 1;
        transform: translateX(0);
      }

      78%, 100% {
        opacity: 0;
        transform: translateX(110%);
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
  image.src = "cat-paw-greeting.gif";
  image.alt = "";

  paw.appendChild(image);
  document.body.appendChild(paw);
})();
