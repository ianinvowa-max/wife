(function () {
  const MOBILE_MAX = 639;
  const MOBILE_GRID = 320;
  const MAP_URL = "https://yandex.ru/maps/org/ani/1129059219/?ll=39.614728%2C47.241748&z=14";
  const GOOGLE_APPS_SCRIPT_URL = "";

  const DRINKS_TO_REPLACE = [
    "Красное вино",
    "Белое вино",
    "Шампанское",
    "Водка",
    "Виски",
    "Коньяк"
  ];

  function numberAttr(element, name) {
    const value =
      element.getAttribute(`data-field-${name}-res-320-value`) ||
      element.getAttribute(`data-field-${name}-value`);
    if (!value) return null;
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function setElement(selector, styles) {
    const element = document.querySelector(selector);
    if (element) Object.assign(element.style, styles);
    return element;
  }

  function setAtom(selector, styles) {
    const atom = document.querySelector(selector)?.querySelector(".tn-atom");
    if (atom) Object.assign(atom.style, styles);
  }

  function applyMobileBase() {
    if (window.innerWidth > MOBILE_MAX) return;

    document.querySelectorAll(".t396__artboard").forEach((artboard) => {
      const height =
        artboard.getAttribute("data-artboard-height-res-320") ||
        artboard.getAttribute("data-artboard-height");
      if (!height) return;

      artboard.style.height = `${height}px`;
      artboard.style.minHeight = `${height}px`;
      const record = artboard.closest(".t396");
      record?.querySelector(".t396__carrier")?.style.setProperty("height", `${height}px`);
      record?.querySelector(".t396__filter")?.style.setProperty("height", `${height}px`);
    });

    document.querySelectorAll(".tn-elem").forEach((element) => {
      const top = numberAttr(element, "top");
      const left = numberAttr(element, "left");
      const width = numberAttr(element, "width");
      const height = numberAttr(element, "height");
      const fontSize = numberAttr(element, "fontsize");
      const atom = element.querySelector(".tn-atom");

      if (top !== null) element.style.top = `${top}px`;
      if (left !== null) element.style.left = `calc(50% - ${MOBILE_GRID / 2}px + ${left}px)`;
      if (width !== null) element.style.width = `${width}px`;
      if (height !== null && element.getAttribute("data-elem-type") !== "text") {
        element.style.height = `${height}px`;
      }
      if (element.getAttribute("data-elem-type") === "text") element.style.height = "auto";
      if (atom && fontSize !== null) atom.style.fontSize = `${fontSize}px`;
    });
  }

  function applyHeroFixes() {
    const wide = window.innerWidth > MOBILE_MAX;

    if (wide) {
      document
        .querySelectorAll(
          "#rec1146577626 .t396__artboard, #rec1146577626 .t396__carrier, #rec1146577626 .t396__filter"
        )
        .forEach((element) => {
          element.style.height = "1220px";
          element.style.minHeight = "1220px";
        });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225127"]', {
        top: "220px",
        left: "calc(50% - 600px + 120px)",
        width: "760px"
      });
      setAtom('#rec1146577626 .tn-elem[data-elem-id="1751579225127"]', {
        fontSize: "112px",
        lineHeight: "0.9"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225125"]', {
        top: "305px",
        left: "calc(50% - 600px + 380px)",
        width: "560px",
        height: "560px"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579835843"]', {
        top: "390px",
        left: "calc(50% - 600px + 130px)"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225129"]', {
        top: "1040px",
        left: "calc(50% - 600px + 240px)",
        width: "720px",
        opacity: "1"
      });
      setAtom('#rec1146577626 .tn-elem[data-elem-id="1751579225129"]', {
        color: "#ffffff",
        fontSize: "74px",
        lineHeight: "1"
      });
    } else {
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225127"]', {
        top: "62px",
        left: "calc(50% - 160px + 13px)",
        width: "560px"
      });
      setAtom('#rec1146577626 .tn-elem[data-elem-id="1751579225127"]', {
        fontSize: "66px",
        lineHeight: "0.9"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225125"]', {
        top: "184px",
        left: "calc(50% - 160px + -26px)",
        width: "372px",
        height: "372px"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579835843"]', {
        top: "135px"
      });
      setElement('#rec1146577626 .tn-elem[data-elem-id="1751579225129"]', {
        top: "596px",
        width: "560px",
        opacity: "1"
      });
      setAtom('#rec1146577626 .tn-elem[data-elem-id="1751579225129"]', {
        color: "#ffffff",
        fontSize: "34px",
        lineHeight: "1.05"
      });
    }

    setElement('#rec1146577626 .tn-elem[data-elem-id="1728553405942"]', {
      top: wide ? "760px" : "578px"
    });
    addWeddingDate(wide);
  }

  function addWeddingDate(wide) {
    const artboard = document.querySelector('#rec1146577626 .t396__artboard');
    if (!artboard) return;

    let date = document.querySelector(".local-wedding-date");
    if (!date) {
      date = document.createElement("div");
      date.className = "local-wedding-date";
      date.textContent = "22 августа 2026";
      artboard.appendChild(date);
    }

    Object.assign(date.style, {
      position: "absolute",
      zIndex: "8",
      left: "50%",
      top: wide ? "900px" : "540px",
      transform: "translateX(-50%)",
      width: wide ? "420px" : "280px",
      color: "#ffffff",
      fontFamily: "Georgia, serif",
      fontSize: wide ? "34px" : "22px",
      fontWeight: "700",
      lineHeight: "1.2",
      textAlign: "center",
      pointerEvents: "none"
    });
  }

  function applyLocationFixes() {
    replaceVisibleText("Сентябрь 2025", "Август 2026");

    const locationText = setElement('#rec1146577641 .tn-elem[data-elem-id="1737657815946"]', {
      width: window.innerWidth > MOBILE_MAX ? "420px" : "315px",
      left:
        window.innerWidth > MOBILE_MAX
          ? "calc(50% - 600px + 390px)"
          : "calc(50% - 160px + 3px)",
      top: window.innerWidth > MOBILE_MAX ? "280px" : "146px"
    });
    if (locationText) {
      const atom = locationText.querySelector(".tn-atom");
      if (atom) {
        atom.style.fontSize = window.innerWidth > MOBILE_MAX ? "24px" : "17px";
        atom.style.lineHeight = "1.18";
      }
    }
  }

	  function applyContactsFixes() {
	    const wide = window.innerWidth > MOBILE_MAX;
	    const sectionHeight = wide ? "2086px" : "1900px";
	    document
	      .querySelectorAll(
	        "#rec1146577681 .t396__artboard, #rec1146577681 .t396__carrier, #rec1146577681 .t396__filter"
	      )
	      .forEach((element) => {
	        element.style.height = sectionHeight;
	        element.style.minHeight = sectionHeight;
	      });
	    setElement('#rec1146577681 .tn-elem[data-elem-id="1737674655147"]', {
	      display: "none"
	    });
    setElement('#rec1146577681 .tn-elem[data-elem-id="1737674655153"]', {
      display: "none"
    });

    const rows = [
      ["1737675646714", "1125px", "1090px"],
      ["1737675735142", "1195px", "1145px"],
      ["1737675735148", "1210px", "1160px"],
      ["1737675658564", "1370px", "1280px"],
      ["1737675876620", "1440px", "1335px"],
      ["1737675876626", "1455px", "1350px"],
      ["1737675691668", "1610px", "1475px"],
      ["1737675919377", "1785px", "1645px"],
      ["1737675919385", "1800px", "1660px"]
    ];
	    rows.forEach(([id, desktopTop, mobileTop]) => {
	      setElement(`#rec1146577681 .tn-elem[data-elem-id="${id}"]`, {
	        top: wide ? desktopTop : mobileTop,
	        opacity: "1"
	      });
	    });
	  }

  function hideSmallDuplicateLabels() {
    document.querySelectorAll(".tn-atom").forEach((atom) => {
      const text = atom.textContent.trim().toLowerCase();
      if (
        text === "локация*" ||
        text === "*программа" ||
        text === "детали*" ||
        text === "*анкета" ||
        text === "контакты*" ||
        text === "*ждём вас"
      ) {
        atom.closest(".tn-elem")?.style.setProperty("display", "none", "important");
      }
    });
  }

  function replaceAlcoholOptions() {
    document.querySelectorAll("input, option").forEach((field) => {
      DRINKS_TO_REPLACE.forEach((drink) => {
        if (field.value === drink) field.value = "Самогон";
      });
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      DRINKS_TO_REPLACE.forEach((drink) => {
        if (node.nodeValue.includes(drink)) {
          node.nodeValue = node.nodeValue.split(drink).join("Самогон");
        }
      });
    });
  }

  function replaceVisibleText(from, to) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (node.nodeValue.includes(from)) node.nodeValue = node.nodeValue.split(from).join(to);
    });
  }

  function updateMapLinks() {
    document.querySelectorAll('a[href="#ndt-show-btn"], a[href*="maps"]').forEach((link) => {
      link.href = MAP_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function setupGoogleSheetsSubmit() {
    if (window.localSheetsSubmitReady) return;
    window.localSheetsSubmitReady = true;

    document.addEventListener(
      "submit",
      (event) => {
        if (!GOOGLE_APPS_SCRIPT_URL) return;
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;

        const payload = new FormData(form);
        payload.append("page", location.href);
        payload.append("submitted_at", new Date().toISOString());
        fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: "POST",
          body: payload,
          mode: "no-cors"
        }).catch(() => {});
      },
      true
    );
  }

  function applyFixes() {
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
    injectCssFixes();
    applyMobileBase();
	    applyHeroFixes();
	    applyLocationFixes();
	    applyContactsFixes();
	    restoreIntroBlock();
	    fixDetailsSlider();
	    setupCountdown();
	    hideSmallDuplicateLabels();
	    replaceAlcoholOptions();
    updateMapLinks();
    setupGoogleSheetsSubmit();
  }

	  function restoreIntroBlock() {
	    setElement('#rec1146577636 .tn-elem[data-elem-id="1701274742939"]', {
	      display: "none"
	    });

	    const heading = setElement('#rec1146577636 .tn-elem[data-elem-id="1737654822217"]', {
	      display: "table",
	      opacity: "1"
	    });
	    const text = setElement('#rec1146577636 .tn-elem[data-elem-id="1684928557161"]', {
	      display: "table",
	      opacity: "1",
	      transform: "none"
	    });

	    if (window.innerWidth <= MOBILE_MAX) {
	      Object.assign(heading?.style || {}, {
	        top: "268px",
	        left: "calc(50% - 160px + 39px)",
	        width: "242px",
	        height: "auto"
	      });
	      Object.assign(text?.style || {}, {
	        top: "373px",
	        left: "calc(50% - 160px + 18px)",
	        width: "285px",
	        height: "auto"
	      });
	    } else {
	      Object.assign(heading?.style || {}, {
	        top: "300px",
	        left: "calc(50% - 600px + 444px)",
	        width: "313px",
	        height: "auto"
	      });
	      Object.assign(text?.style || {}, {
	        top: "432px",
	        left: "calc(50% - 600px + 407px)",
	        width: "387px",
	        height: "auto"
	      });
	    }
	    ensureIntroCalendar();
	  }

	  function ensureIntroCalendar() {
	    const artboard = document.querySelector("#rec1146577636 .t396__artboard");
	    if (!artboard) return;

	    let calendar = artboard.querySelector(".local-calendar");
	    if (!calendar) {
	      calendar = document.createElement("div");
	      calendar.className = "local-calendar";
	      artboard.appendChild(calendar);
	    }

	    const blanks = Array.from({ length: 5 }, () => "<span></span>").join("");
	    const days = Array.from({ length: 31 }, (_, index) => {
	      const day = index + 1;
	      return `<span class="${day === 22 ? "is-wedding-day" : ""}">${day}</span>`;
	    }).join("");

	    calendar.innerHTML = `
	      <div class="local-calendar__title">Август 2026</div>
	      <div class="local-calendar__weekdays">
	        <span>ПН</span><span>ВТ</span><span>СР</span><span>ЧТ</span><span>ПТ</span><span>СБ</span><span>ВС</span>
	      </div>
	      <div class="local-calendar__days">${blanks}${days}</div>
	    `;
	  }

	  function fixDetailsSlider() {
	    const knob = setElement('#rec1146577666 .tn-elem[data-elem-id="1752536976084"]', {
	      transform: "none",
	      opacity: "1"
	    });
	    knob?.removeAttribute("data-animate-sbs-loop");
	    knob?.removeAttribute("data-animate-sbs-opts");
	    knob?.removeAttribute("data-animate-sbs-opts-res-320");

	    if (window.innerWidth <= MOBILE_MAX) {
	      setElement('#rec1146577666 .tn-elem[data-elem-id="1752536976083"]', {
	        left: "calc(50% - 160px + 218px)",
	        width: "101px"
	      });
	      setElement('#rec1146577666 .tn-elem[data-elem-id="1752536976084"]', {
	        left: "calc(50% - 160px + 292px)",
	        width: "22px",
	        height: "22px",
	        top: "762px"
	      });
	    }
	  }

  function setupCountdown() {
    const container = document.querySelector(
      '#rec1146577686 .tn-elem[data-elem-id="1737674878922"] .tn-atom'
    );
    if (!container) return;

    container.innerHTML = '<div class="local-countdown"></div>';
    const target = new Date("2026-08-22T17:00:00+03:00").getTime();

    function render() {
      const diff = Math.max(0, target - Date.now());
      const day = 24 * 60 * 60 * 1000;
      const hour = 60 * 60 * 1000;
      const minute = 60 * 1000;
      const values = [
        ["дней", Math.floor(diff / day)],
        ["часов", Math.floor((diff % day) / hour)],
        ["минут", Math.floor((diff % hour) / minute)],
        ["секунд", Math.floor((diff % minute) / 1000)]
      ];

      const targetEl = container.querySelector(".local-countdown");
      if (!targetEl) return;
      targetEl.innerHTML = values
        .map(([label, value]) => `<div><strong>${value}</strong><span>${label}</span></div>`)
        .join("");
    }

    render();
    if (!window.localCountdownInterval) {
      window.localCountdownInterval = setInterval(render, 1000);
    }
  }

  function injectCssFixes() {
    if (document.getElementById("local-css-fixes")) return;

    const style = document.createElement("style");
    style.id = "local-css-fixes";
    style.textContent = `
      @media (min-width: 640px) {
        #rec1146577626 .t396__artboard,
        #rec1146577626 .t396__carrier,
        #rec1146577626 .t396__filter {
          height: 1220px !important;
          min-height: 1220px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225127"] {
          top: 95px !important;
          left: calc(50% - 600px + 220px) !important;
          width: 610px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1752536653601"] {
          top: 0 !important;
          left: calc(50% - 600px + 0px) !important;
          width: 1200px !important;
          height: 1220px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225127"] .tn-atom {
          font-size: 98px !important;
          line-height: 0.9 !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225125"] {
          top: 270px !important;
          left: calc(50% - 600px + 390px) !important;
          width: 520px !important;
          height: 520px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579835843"] {
          top: 245px !important;
          left: calc(50% - 600px + 230px) !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1728553405942"] {
          top: 650px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225129"] {
          top: 1060px !important;
          left: calc(50% - 600px + 255px) !important;
          width: 690px !important;
          opacity: 1 !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225129"] .tn-atom {
          color: #fff !important;
          font-size: 68px !important;
          line-height: 1 !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737674655147"] {
          display: none !important;
        }

	        #rec1146577681 .tn-elem[data-elem-id="1737674655153"] {
	          display: none !important;
	        }

	        #rec1146577681 .t396__artboard,
	        #rec1146577681 .t396__carrier,
	        #rec1146577681 .t396__filter {
	          height: 2086px !important;
	          min-height: 2086px !important;
	        }
	
	        #rec1146577681 .tn-elem[data-elem-id="1737675646714"],
        #rec1146577681 .tn-elem[data-elem-id="1737675658564"] {
          left: calc(50% - 600px + 362px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675691668"] {
          left: calc(50% - 600px + 413px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675735142"],
        #rec1146577681 .tn-elem[data-elem-id="1737675876620"],
        #rec1146577681 .tn-elem[data-elem-id="1737675919377"] {
          left: calc(50% - 600px + 479px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675735148"],
        #rec1146577681 .tn-elem[data-elem-id="1737675876626"],
        #rec1146577681 .tn-elem[data-elem-id="1737675919385"] {
          left: calc(50% - 600px + 469px) !important;
        }
      }

      @media (max-width: 639px) {
        #rec1146577626 .tn-elem[data-elem-id="1751579225127"] {
          top: 62px !important;
          left: calc(50% - 160px + 13px) !important;
          width: 560px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225127"] .tn-atom {
          font-size: 66px !important;
          line-height: 0.9 !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225125"] {
          top: 184px !important;
          left: calc(50% - 160px - 26px) !important;
          width: 372px !important;
          height: 372px !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225129"] {
          top: 596px !important;
          opacity: 1 !important;
        }

        #rec1146577626 .tn-elem[data-elem-id="1751579225129"] .tn-atom {
          color: #fff !important;
          font-size: 34px !important;
          line-height: 1.05 !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737674655147"] {
          display: none !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737674655153"] {
          display: none !important;
        }

	        #rec1146577681 .tn-elem[data-elem-id="1737675646714"],
	        #rec1146577681 .tn-elem[data-elem-id="1737675658564"],
        #rec1146577681 .tn-elem[data-elem-id="1737675691668"],
        #rec1146577681 .tn-elem[data-elem-id="1737675735142"],
        #rec1146577681 .tn-elem[data-elem-id="1737675735148"],
        #rec1146577681 .tn-elem[data-elem-id="1737675876620"],
        #rec1146577681 .tn-elem[data-elem-id="1737675876626"],
	        #rec1146577681 .tn-elem[data-elem-id="1737675919377"],
	        #rec1146577681 .tn-elem[data-elem-id="1737675919385"] {
	          z-index: 5 !important;
	          opacity: 1 !important;
	        }

	        #rec1146577681 .t396__artboard,
	        #rec1146577681 .t396__carrier,
	        #rec1146577681 .t396__filter {
	          height: 1900px !important;
	          min-height: 1900px !important;
	        }

        #rec1146577681 .tn-elem[data-elem-id="1737675646714"] {
          top: 1165px !important;
          left: calc(50% - 160px + 24px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675735142"] {
          top: 1224px !important;
          left: calc(50% - 160px + 74px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675735148"] {
          top: 1239px !important;
          left: calc(50% - 160px + 29px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675658564"] {
          top: 1352px !important;
          left: calc(50% - 160px + 24px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675876620"] {
          top: 1411px !important;
          left: calc(50% - 160px + 74px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675876626"] {
          top: 1426px !important;
          left: calc(50% - 160px + 29px) !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675691668"] {
          top: 1548px !important;
          left: calc(50% - 160px + 24px) !important;
          width: 272px !important;
        }

        #rec1146577681 .tn-elem[data-elem-id="1737675919377"] {
          top: 1726px !important;
          left: calc(50% - 160px + 74px) !important;
        }

	        #rec1146577681 .tn-elem[data-elem-id="1737675919385"] {
	          top: 1741px !important;
	          left: calc(50% - 160px + 29px) !important;
	        }

	        #rec1146577666 .tn-elem[data-elem-id="1752536976083"] {
	          left: calc(50% - 160px + 218px) !important;
	          width: 101px !important;
	        }

	        #rec1146577666 .tn-elem[data-elem-id="1752536976084"] {
	          left: calc(50% - 160px + 292px) !important;
	          top: 762px !important;
	          width: 22px !important;
	          height: 22px !important;
	          transform: none !important;
	          opacity: 1 !important;
	        }
	      }

	      #rec1146577636 .tn-elem[data-elem-id="1701274742939"] {
	        display: none !important;
	      }

	      #rec1146577636 .tn-elem[data-elem-id="1737654822217"],
	      #rec1146577636 .tn-elem[data-elem-id="1684928557161"] {
	        display: table !important;
	        opacity: 1 !important;
	      }

	      #rec1146577666 .tn-elem[data-elem-id="1752536976084"] {
	        transform: none !important;
	        opacity: 1 !important;
	      }

	      @media (min-width: 640px) {
	        #rec1146577636 .tn-elem[data-elem-id="1737654822217"] {
	          top: 300px !important;
	          left: calc(50% - 600px + 444px) !important;
	          width: 313px !important;
	          height: auto !important;
	        }

	        #rec1146577636 .tn-elem[data-elem-id="1684928557161"] {
	          top: 432px !important;
	          left: calc(50% - 600px + 407px) !important;
	          width: 387px !important;
	          height: auto !important;
	        }

	        #rec1146577666 .tn-elem[data-elem-id="1752536976084"] {
	          width: 24px !important;
	          height: 24px !important;
	          top: 855px !important;
	        }
	      }

	      .local-calendar {
	        position: absolute;
	        z-index: 8;
	        color: #620d0a;
	        font-family: Georgia, serif;
	        text-align: center;
	        pointer-events: none;
	      }

	      .local-calendar__title {
	        margin-bottom: 12px;
	        font-size: 28px;
	        font-weight: 700;
	        text-transform: uppercase;
	        letter-spacing: 0;
      }

      .local-calendar__weekdays,
      .local-calendar__days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        align-items: center;
      }

	      .local-calendar__weekdays {
	        margin-bottom: 8px;
	        font-size: 18px;
	        font-weight: 700;
	      }

	      .local-calendar__days {
	        row-gap: 4px;
	        font-size: 18px;
	      }

	      .local-calendar__days span {
	        display: grid;
	        place-items: center;
	        min-height: 26px;
	      }

	      .local-calendar__days .is-wedding-day {
	        width: 32px;
	        height: 32px;
	        margin: 0 auto;
	        border: 2px solid #620d0a;
	        border-radius: 50%;
	        box-shadow: inset 0 0 0 3px #fff, inset 0 0 0 5px #620d0a;
	      }

      .local-countdown {
        display: flex;
        justify-content: center;
        gap: 12px;
        color: #620d0a;
        font-family: Georgia, serif;
      }

      .local-countdown div {
        display: grid;
        place-items: center;
        width: 66px;
        height: 66px;
        border: 1px solid #620d0a;
        border-radius: 50%;
      }

      .local-countdown strong {
        font-size: 24px;
        line-height: 1;
      }

      .local-countdown span {
        font-size: 10px;
        line-height: 1;
      }

	      @media (min-width: 640px) {
	        .local-calendar {
	          top: 890px;
	          left: calc(50% - 600px + 420px);
	          width: 360px;
	        }
	      }

	      @media (max-width: 639px) {
	        .local-calendar {
	          top: 748px;
	          left: calc(50% - 160px + 28px);
	          width: 264px;
	        }

	        .local-calendar__title {
	          margin-bottom: 10px;
	          font-size: 26px;
	        }

	        .local-calendar__weekdays {
	          margin-bottom: 7px;
	          font-size: 16px;
	        }

	        .local-calendar__days {
	          row-gap: 3px;
	          font-size: 17px;
	        }

	        .local-calendar__days span {
	          min-height: 25px;
	        }

	        .local-calendar__days .is-wedding-day {
	          width: 30px;
	          height: 30px;
	          border-width: 2px;
	        }

        .local-countdown {
          gap: 8px;
        }

        .local-countdown div {
          width: 54px;
          height: 54px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  window.addEventListener("load", () => {
    applyFixes();
    setTimeout(applyFixes, 300);
    setTimeout(applyFixes, 1200);
    setTimeout(applyFixes, 2500);
  });
  window.addEventListener("resize", applyFixes);
})();
