
(() => {
  if (document.getElementById("onewayCatPaw")) return;

  const style = document.createElement("style");
  style.textContent = `
    #onewayCatPaw {
      position: fixed;
      z-index: 50;
      top: 38%;
      right: max(0px, calc((100vw - 760px) / 2));
      width: clamp(112px, 25vw, 185px);
      height: auto;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      transform: translateX(110%) rotate(18deg);
      transform-origin: 92% 82%;
      opacity: 0;
      pointer-events: none;
      filter: drop-shadow(0 5px 9px rgba(0,0,0,.25));
      animation: catHello 9s ease-in-out 2s infinite;
      -webkit-tap-highlight-color: transparent;
    }

    #onewayCatPaw svg {
      display: block;
      width: 100%;
      overflow: visible;
    }

    @keyframes catHello {
      0%, 68% {
        transform: translateX(110%) rotate(18deg);
        opacity: 0;
      }
      73% {
        transform: translateX(12%) rotate(-8deg);
        opacity: 1;
      }
      78% {
        transform: translateX(8%) rotate(12deg);
      }
      83% {
        transform: translateX(8%) rotate(-10deg);
      }
      88% {
        transform: translateX(8%) rotate(9deg);
      }
      93%, 100% {
        transform: translateX(110%) rotate(18deg);
        opacity: 0;
      }
    }

    #onewayCatPaw.cat-fast {
      animation: catTap 1.25s ease-in-out;
      opacity: 1;
      pointer-events: auto;
    }

    @keyframes catTap {
      0% { transform: translateX(110%) rotate(18deg); opacity: 0; }
      25% { transform: translateX(8%) rotate(-10deg); opacity: 1; }
      42% { transform: translateX(8%) rotate(13deg); }
      58% { transform: translateX(8%) rotate(-11deg); }
      74% { transform: translateX(8%) rotate(9deg); }
      100% { transform: translateX(110%) rotate(18deg); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      #onewayCatPaw {
        animation: none;
        opacity: .9;
        transform: translateX(35%) rotate(-5deg);
      }
    }
  `;
  document.head.appendChild(style);

  const paw = document.createElement("button");
  paw.id = "onewayCatPaw";
  paw.type = "button";
  paw.setAttribute("aria-label", "Pisica te salută");

  paw.innerHTML = `
    <svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="catFur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".48" stop-color="#dedbd7"/>
          <stop offset="1" stop-color="#8d9297"/>
        </linearGradient>
        <radialGradient id="catPink">
          <stop offset="0" stop-color="#f5c2bd"/>
          <stop offset="1" stop-color="#bd7778"/>
        </radialGradient>
        <filter id="catSoft">
          <feGaussianBlur stdDeviation="2"/>
        </filter>
      </defs>

      <!-- Blănița brațului -->
      <path d="M157 220 C166 182 173 157 184 132
        C198 107 218 91 240 86 L240 220Z"
        fill="url(#catFur)"/>

      <!-- Palma -->
      <path d="M64 169 C37 155 30 132 39 109
        C44 94 54 85 61 68
        C66 48 77 20 99 17
        C117 14 126 31 133 45
        C145 20 166 15 180 29
        C193 43 188 62 188 69
        C208 70 220 88 212 108
        C225 127 214 151 194 160
        C166 179 99 193 64 169Z"
        fill="url(#catFur)" stroke="#f6f3ef" stroke-width="3"/>

      <!-- Degete și pernițe -->
      <ellipse cx="62" cy="82" rx="16" ry="23"
        transform="rotate(24 62 82)" fill="url(#catPink)"/>
      <ellipse cx="99" cy="47" rx="17" ry="23"
        transform="rotate(8 99 47)" fill="url(#catPink)"/>
      <ellipse cx="151" cy="48" rx="17" ry="23"
        transform="rotate(-8 151 48)" fill="url(#catPink)"/>
      <ellipse cx="190" cy="86" rx="16" ry="22"
        transform="rotate(-22 190 86)" fill="url(#catPink)"/>

      <path d="M87 123 C91 101 111 94 131 98
        C151 101 164 116 160 137
        C156 157 134 166 113 159
        C94 154 82 142 87 123Z"
        fill="url(#catPink)"/>

      <!-- Textură fină de blană -->
      <g fill="none" stroke="#fff" stroke-width="2"
        stroke-linecap="round" opacity=".55">
        <path d="M49 112l-7 10 M56 128l-6 9 M76 24l-5 10"/>
        <path d="M92 12l-2 9 M119 20l2 9 M174 19l5 9"/>
        <path d="M203 105l9 5 M194 151l8 5"/>
        <path d="M176 177l7 6 M187 169l7 5"/>
      </g>

      <!-- Fire de blană gri pe braț -->
      <g fill="none" stroke="#747b82" stroke-width="3"
        stroke-linecap="round" opacity=".6">
        <path d="M191 153l-10 13 M207 139l-8 14"/>
        <path d="M218 120l-8 13 M229 165l-8 12"/>
      </g>
    </svg>
  `;

  document.body.appendChild(paw);

  paw.addEventListener("click", () => {
    paw.classList.remove("cat-fast");
    void paw.offsetWidth;
    paw.classList.add("cat-fast");
  });

  paw.addEventListener("animationend", event => {
    if (event.animationName === "catTap") {
      paw.classList.remove("cat-fast");
    }
  });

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
