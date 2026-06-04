(function () {
  var accent = "#a88466";
  var accentDark = "#8f765e";
  var light = "#fffaf1";

  var css = [
    ".music-toggle{position:fixed;right:18px;bottom:18px;z-index:100000;padding:12px 16px;border:1px solid rgba(255,250,241,.72);border-radius:999px;background:rgba(143,118,94,.94);color:" + light + ";font-family:Arial,sans-serif;font-size:13px;line-height:1;box-shadow:0 10px 30px rgba(0,0,0,.22);cursor:pointer}",
    ".invite-reveal{opacity:0!important;transform:translateY(32px)!important;transition:opacity 1.15s ease,transform 1.15s ease!important;will-change:opacity,transform}",
    ".invite-reveal.invite-reveal--visible{opacity:1!important;transform:translateY(0)!important}",
    ".wedding-date-inline{display:block;margin-top:13px;font-size:22px;line-height:1.25;font-weight:900;letter-spacing:.3px}",

    "#rec867221427 .t396__artboard,#rec867221428 .t396__artboard{background-color:#fffefd!important}",
    "#rec867221427 .t396__carrier,#rec867221428 .t396__carrier{opacity:.72!important}",
    "#allrecords .tn-elem[data-elem-type='text'] .tn-atom{color:" + accent + "!important}",
    "#rec867221430 .tn-elem[data-elem-type='shape'] .tn-atom{background-color:" + accentDark + "!important;border-color:" + accentDark + "!important}",
    "#rec867221430 .tn-elem[data-elem-type='vector'] svg path,#rec867221430 .tn-elem[data-elem-type='vector'] svg rect,#rec867221430 .tn-elem[data-elem-type='vector'] svg line,#rec867221430 .tn-elem[data-elem-type='vector'] svg circle{stroke:" + accent + "!important;fill:" + accent + "!important}",

    "#rec867221430 .tn-elem[data-elem-id='1740943406896'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943609643'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943489903'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943541063'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740606292560'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943443300'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943550085'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943453484'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943560214'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740606477868'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740943498803'] .tn-atom{color:" + light + "!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951491414'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491402'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491417'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491410'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491421'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491406'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491424'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951491395'] .tn-atom{color:" + light + "!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740950458035'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740948279142'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740948279157'] *{color:" + light + "!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] input,#rec867221430 .tn-elem[data-elem-id='1740948279157'] textarea,#rec867221430 .tn-elem[data-elem-id='1740948279157'] select{color:#1b1b1b!important;border-color:rgba(255,250,241,.72)!important;background:#fffcfc!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] input[type='radio'],#rec867221430 .tn-elem[data-elem-id='1740948279157'] input[type='checkbox']{background:transparent!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] input::placeholder,#rec867221430 .tn-elem[data-elem-id='1740948279157'] textarea::placeholder{color:rgba(27,27,27,.55)!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] .t-input-group{margin-bottom:15px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] .t-input-title{line-height:1.25!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] .t-radio__control,#rec867221430 .tn-elem[data-elem-id='1740948279157'] .t-checkbox__control{display:block!important;line-height:1.25!important;margin-bottom:7px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] textarea{min-height:58px!important;padding-top:9px!important}",

    "#rec867221427 .tn-elem[data-elem-id='1740437302394']{display:table!important;top:292px!important;left:calc(50% - 160px + 74px)!important;width:170px!important;height:auto!important;z-index:5!important}",
    "#rec867221428 .tn-elem[data-elem-id='1740437929384']{display:table!important;top:298px!important;left:calc(50% - 160px + 74px)!important;width:170px!important;height:auto!important;z-index:4!important}",
    "#rec867221427 .tn-elem[data-elem-id='1740437302394'] .tn-atom__img,#rec867221428 .tn-elem[data-elem-id='1740437929384'] .tn-atom__img{content:url('./Макет №1_files/flower.png')!important}",
    "#rec867221430{height:calc(4970px + (100vw * 1.36) + 440px)!important;overflow:hidden!important}",
    "#rec867221430 .t396__artboard,#rec867221430 .t396__carrier,#rec867221430 .t396__filter{height:calc(4970px + (100vw * 1.36) + 440px)!important;min-height:calc(4970px + (100vw * 1.36) + 440px)!important;overflow:hidden!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951541898']{display:none!important;visibility:hidden!important;opacity:0!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951541898'] .tn-atom__img{content:url('./Макет №1_files/flower.png')!important;transform:scaleX(-1)!important;transform-origin:center center!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740949777850']{display:none!important;visibility:hidden!important;opacity:0!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951416732']{display:none!important;visibility:hidden!important;opacity:0!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740946049775'] .tn-atom__img{content:url('./Макет №1_files/middle-photo.jpg')!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951281738'] .tn-atom__img{content:url('./Макет №1_files/final-photo.png')!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951281738']{display:none!important;visibility:hidden!important;opacity:0!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951281738'] .tn-atom__sticky-wrapper,#rec867221430 .tn-elem[data-elem-id='1740951281738'] .tn-atom{width:390px!important;height:300px!important;opacity:1!important;transform:none!important;overflow:hidden!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951281738'] .tn-atom__img{width:390px!important;height:300px!important;object-fit:cover!important;object-position:center bottom!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740606463738'],#rec867221430 .tn-elem[data-elem-id='1740951491377'],#rec867221430 .tn-elem[data-elem-id='1740951491414'],#rec867221430 .tn-elem[data-elem-id='1740951491417'],#rec867221430 .tn-elem[data-elem-id='1740951491421'],#rec867221430 .tn-elem[data-elem-id='1740951491424'],#rec867221430 .tn-elem[data-elem-id='1740951491402'],#rec867221430 .tn-elem[data-elem-id='1740951491410'],#rec867221430 .tn-elem[data-elem-id='1740951491406'],#rec867221430 .tn-elem[data-elem-id='1740951491395'],#rec867221430 .tn-elem[data-elem-id='1740951491392'],#rec867221430 .tn-elem[data-elem-id='1740952191717'],#rec867221430 .tn-elem[data-elem-id='1740952188729']{display:none!important;visibility:hidden!important;opacity:0!important}",
    ".final-photo-section{position:absolute;top:4970px;left:calc(50% - 50vw);width:100vw;height:calc(100vw * 1.36);z-index:140;overflow:visible;background:url('./Макет №1_files/final-photo-custom.png') center center/cover no-repeat}",
    ".final-photo-section:before{content:'';position:absolute;top:-46px;left:0;width:100%;height:72px;z-index:2;background:url('./Макет №1_files/paper-edge-horizontal-cw.png') center center/100% 100% no-repeat;filter:grayscale(1) brightness(.82);opacity:.96;pointer-events:none}",
    ".custom-countdown-title,.custom-countdown{display:none!important}",
    ".final-countdown-section{position:absolute;top:calc(4970px + (100vw * 1.36));left:calc(50% - 50vw);width:100vw;min-height:470px;z-index:150;background:#fffefd;color:" + accent + ";text-align:center;font-family:Montserrat-Regular,Arial,sans-serif;box-sizing:border-box;padding:58px 18px 80px;overflow:hidden}",
    ".final-countdown-section:before{content:'';position:absolute;top:0;left:-30px;width:380px;height:95px;background:linear-gradient(to bottom,rgba(255,254,253,1),rgba(255,254,253,.86) 55%,rgba(255,254,253,0));z-index:0}",
    "@keyframes finalFlowerReveal{0%{opacity:0;transform:scaleX(-1) translateY(28px) rotate(-4deg)}100%{opacity:1;transform:scaleX(-1) translateY(0) rotate(0deg)}}",
    "@keyframes finalFlowerSway{0%,100%{transform:scaleX(-1) rotate(-1.5deg)}50%{transform:scaleX(-1) rotate(2deg)}}",
    ".final-countdown-flower{position:absolute;left:-30px;bottom:-42px;width:124px;height:auto;z-index:1;transform-origin:50% 100%;animation:finalFlowerReveal 1.4s ease both,finalFlowerSway 5.5s ease-in-out 1.4s infinite}",
    ".final-countdown-title{position:relative;z-index:2;margin:0 auto 34px;width:100%;font-size:38px;line-height:1.1;font-weight:400;text-transform:uppercase}",
    ".final-countdown{position:relative;z-index:2;margin:0 auto;display:grid;width:calc(100vw - 44px);grid-template-columns:repeat(4,1fr);gap:0;color:" + light + ";background:" + accentDark + ";border-radius:999px;padding:12px 8px 10px;box-sizing:border-box;box-shadow:0 8px 24px rgba(0,0,0,.18)}",
    ".final-countdown__value{font-size:22px;line-height:1;font-weight:900;color:" + light + "}",
    ".final-countdown__label{margin-top:5px;font-size:8px;line-height:1.1;font-weight:900;color:" + light + ";text-transform:uppercase}",
    ".custom-countdown__value{font-size:22px;line-height:1;font-weight:900;color:" + light + "}",
    ".custom-countdown__label{margin-top:5px;font-size:8px;line-height:1.1;font-weight:900;color:" + light + ";text-transform:uppercase}",
    "#rec867221430 .tn-elem[data-elem-id='1740945234453']{top:92px!important;left:calc(50% - 160px + 17px)!important;width:286px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1739747157108']{display:none!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740947825709'],#rec867221430 .tn-elem[data-elem-id='1740947825714'],#rec867221430 .tn-elem[data-elem-id='1740947818559'],#rec867221430 .tn-elem[data-elem-id='1740947818561']{display:none!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740950645221'],#rec867221430 .tn-elem[data-elem-id='1740950749498'],#rec867221430 .tn-elem[data-elem-id='1740950740489']{display:none!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943335682']{top:445px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943489903']{top:453px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943541063']{top:460px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740944144053']{top:496px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740606292560']{top:498px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943443300']{top:508px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943550085']{top:514px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740944152085']{top:551px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943453484']{top:564px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943560214']{top:569px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740944077265']{top:607px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740606477868']{top:619px!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740943498803']{top:624px!important}",
    ".dresscode-section{position:absolute;top:1740px;left:calc(50% - 160px + 0px);width:320px;z-index:35;color:" + accent + ";text-align:center;font-family:Montserrat-Regular,Arial,sans-serif}",
    ".dresscode-section__title{font-family:Montserrat-Regular,Arial,sans-serif;font-size:55px;line-height:1.02;font-weight:400;text-transform:uppercase;margin:0 0 26px;letter-spacing:0}",
    ".dresscode-section__intro{font-size:21px;line-height:1.36;margin:0 auto 26px;width:310px}",
    ".dresscode-section__note{font-size:24px;line-height:1.28;margin:30px auto 0;width:310px}",
    ".dresscode-gallery{width:320px;display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
    ".dresscode-gallery__col{display:grid;gap:8px;align-content:start}",
    ".dresscode-gallery img{width:100%;height:186px;display:block;object-fit:cover;border-radius:0}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279142']{display:none!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740950458035']{display:table!important;top:1960px!important;left:calc(50% - 160px + 0px)!important;width:320px!important;text-align:center!important;z-index:30!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740950458035'] .tn-atom{width:320px!important;font-size:30px!important;line-height:1.15!important;text-align:center!important;display:block!important;font-family:Montserrat-Regular,Arial,sans-serif!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157']{display:table!important;top:2030px!important;left:calc(50% - 160px + 10px)!important;width:300px!important;height:672px!important;z-index:30!important;overflow:hidden!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948279157'] .tn-atom{width:300px!important;height:672px!important;overflow:hidden!important}",
    ".yandex-form-embed{width:580px!important;height:1290px!important;border:0!important;display:block!important;background:#fff!important;transform:scale(.52)!important;transform-origin:top left!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951060629']{top:2845px!important;left:calc(50% - 160px + 0px)!important;width:320px!important;text-align:center!important;z-index:30!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951060629'] .tn-atom{width:320px!important;font-size:30px!important;line-height:1.15!important;text-align:center!important;display:block!important;font-family:Montserrat-Regular,Arial,sans-serif!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951164506']{display:table!important;top:2915px!important;left:calc(50% - 160px + 18px)!important;width:284px!important;text-align:center!important;z-index:30!important;opacity:1!important;visibility:visible!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951164506'] .tn-atom{width:284px!important;font-size:12.5px!important;line-height:1.32!important;text-align:center!important;display:block!important;word-break:normal!important;overflow-wrap:break-word!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951436649']{display:table!important;top:3185px!important;left:calc(50% - 160px + 0px)!important;width:320px!important;text-align:center!important;z-index:31!important;opacity:1!important;visibility:visible!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951436649'] .tn-atom{width:320px!important;font-size:30px!important;line-height:1.15!important;text-align:center!important;display:block!important;font-family:Montserrat-Regular,Arial,sans-serif!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948052750']{display:table!important;top:3275px!important;left:calc(50% - 160px + 30px)!important;width:260px!important;text-align:center!important;z-index:30!important;opacity:1!important;visibility:visible!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740948052750'] .tn-atom{width:260px!important;font-size:12.5px!important;line-height:1.32!important;text-align:center!important;display:block!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740606463738']{left:calc(50% - 160px + 0px)!important;width:320px!important;text-align:center!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740606463738'] .tn-atom{width:320px!important;text-align:center!important;display:block!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951164506'] .tn-atom__sticky-wrapper,#rec867221430 .tn-elem[data-elem-id='1740951436649'] .tn-atom__sticky-wrapper,#rec867221430 .tn-elem[data-elem-id='1740948052750'] .tn-atom__sticky-wrapper,#rec867221430 .tn-elem[data-elem-id='1740606463738'] .tn-atom__sticky-wrapper{display:table!important;opacity:1!important;visibility:visible!important;transform:none!important}",

    "body:not(.desktop-invite-frame){background:#fffdf9!important}",
    "#rec1578292001,.desktop-invite-iframe{display:none!important}",
    "@media screen and (min-width:361px) and (max-width:430px){html,body,#allrecords{width:100%!important;max-width:100%!important;overflow-x:hidden!important}#rec867221426 .t396__elem,#rec867221427 .t396__elem,#rec867221428 .t396__elem,#rec867221429 .t396__elem,#rec867221430 .t396__elem{zoom:1.25!important}.dresscode-section{left:calc(50% - 160px)!important}.final-photo-section{left:0!important;width:100vw!important}.final-countdown-section{left:0!important;width:100vw!important}.music-toggle{right:14px!important;bottom:14px!important}}",
    "@media screen and (max-width:360px){html,body,#allrecords{width:100%!important;max-width:100%!important;overflow-x:hidden!important}#rec867221427 .tn-elem[data-elem-id='1740437302394'],#rec867221428 .tn-elem[data-elem-id='1740437929384']{left:calc(50% - 85px)!important}.dresscode-section{left:12px!important;width:calc(100vw - 24px)!important}.dresscode-section__title{font-size:clamp(46px,15vw,55px)!important}.dresscode-section__intro,.dresscode-section__note{width:100%!important;font-size:clamp(20px,6.1vw,24px)!important}.dresscode-gallery{width:100%!important;gap:7px!important}.dresscode-gallery__col{gap:7px!important}.dresscode-gallery img{height:calc((100vw - 31px) * .58)!important}#rec867221430 .tn-elem[data-elem-id='1740945234453']{left:14px!important;width:calc(100vw - 28px)!important}#rec867221430 .tn-elem[data-elem-id='1740950458035'],#rec867221430 .tn-elem[data-elem-id='1740951060629'],#rec867221430 .tn-elem[data-elem-id='1740951436649'],#rec867221430 .tn-elem[data-elem-id='1740606463738']{left:0!important;width:100vw!important}#rec867221430 .tn-elem[data-elem-id='1740950458035'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951060629'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740951436649'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740606463738'] .tn-atom{width:100vw!important;font-size:clamp(28px,8.6vw,30px)!important}#rec867221430 .tn-elem[data-elem-id='1740948279157']{left:12px!important;width:calc(100vw - 24px)!important;height:724px!important}#rec867221430 .tn-elem[data-elem-id='1740948279157'] .tn-atom{width:100%!important;height:100%!important}.yandex-form-embed{transform:scale(.56)!important}#rec867221430 .tn-elem[data-elem-id='1740951164506']{left:18px!important;width:calc(100vw - 36px)!important}#rec867221430 .tn-elem[data-elem-id='1740951164506'] .tn-atom{width:100%!important;font-size:12px!important;line-height:1.31!important}#rec867221430 .tn-elem[data-elem-id='1740948052750']{left:24px!important;width:calc(100vw - 48px)!important}#rec867221430 .tn-elem[data-elem-id='1740948052750'] .tn-atom{width:100%!important;font-size:12px!important;line-height:1.31!important}.final-countdown{width:calc(100vw - 28px)!important;padding-left:6px!important;padding-right:6px!important}.final-countdown__value{font-size:20px!important}.final-countdown__label{font-size:7px!important}.music-toggle{right:10px!important;bottom:10px!important;padding:11px 14px!important;font-size:12px!important}}",
    "@media screen and (max-width:330px){#rec867221430 .tn-elem[data-elem-id='1740948279157']{height:658px!important}.yandex-form-embed{transform:scale(.51)!important}#rec867221430 .tn-elem[data-elem-id='1740951164506'] .tn-atom,#rec867221430 .tn-elem[data-elem-id='1740948052750'] .tn-atom{font-size:11.7px!important;line-height:1.3!important}.final-countdown__value{font-size:18px!important}.final-countdown__label{font-size:6.5px!important}}",
    "@media (prefers-reduced-motion:reduce){.invite-reveal{opacity:1;transform:none;transition:none}}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function ready(fn) {
    if (document.readyState !== "loading") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  function setText(id, html) {
    document.querySelectorAll("[data-elem-id='" + id + "'] .tn-atom").forEach(function (node) {
      node.innerHTML = html;
    });
  }

  function replaceImage(id, src) {
    document.querySelectorAll("[data-elem-id='" + id + "'] img").forEach(function (img) {
      img.src = src;
      img.setAttribute("data-original", src);
    });
  }

  function setFormHtml() {
    var form = document.querySelector("[data-elem-id='1740948279157'] form");
    if (!form) return;

    if (!document.querySelector("script[data-yandex-form-embed]")) {
      var script = document.createElement("script");
      script.src = "https://forms.yandex.com/_static/embed.js";
      script.async = true;
      script.setAttribute("data-yandex-form-embed", "true");
      document.head.appendChild(script);
    }
    form.innerHTML = '<iframe class="yandex-form-embed" src="https://forms.yandex.com/u/6a1fe7b884227c410c6b47e9?iframe=1" frameborder="0" name="ya-form-6a1fe7b884227c410c6b47e9" width="580" height="1290"></iframe>';
    form.removeAttribute("action");
    form.removeAttribute("method");
  }

  function addDresscodeGallery() {
    var artboard = document.querySelector("#rec867221430 .t396__artboard");
    if (!artboard || document.querySelector(".dresscode-section")) return;

    var section = document.createElement("div");
    section.className = "dresscode-section";
    var gallery = document.createElement("div");
    gallery.className = "dresscode-gallery";
    var women = ["dresscode-01.jpg", "dresscode-02.jpg", "dresscode-03.jpg"];
    var men = ["dresscode-04.jpg", "dresscode-05.jpg", "dresscode-06.jpg"];
    var renderColumn = function (files, title) {
      return '<div class="dresscode-gallery__col">' + files.map(function (file, index) {
        return '<img src="./Макет №1_files/' + file + '" alt="' + title + ' ' + (index + 1) + '">';
      }).join("") + "</div>";
    };
    gallery.innerHTML = renderColumn(women, "Дресс-код девушки") + renderColumn(men, "Дресс-код мужчины");
    section.innerHTML = [
      '<div class="dresscode-section__title">ДРЕСС-КОД</div>',
      '<div class="dresscode-section__intro">Будем благодарны, если вы поддержите нашу цветовую палитру в своих нарядах.</div>'
    ].join("");
    section.appendChild(gallery);
    section.insertAdjacentHTML("beforeend", '<div class="dresscode-section__note">Дорогие дамы, избегайте белых платьев. Невеста - одна.<br><br>Мужчины: брюки + рубашка/поло, без пиджаков!</div>');
    artboard.appendChild(section);
  }

  function startCountdown() {
    var artboard = document.querySelector("#rec867221430 .t396__artboard");
    if (!artboard) return;

    if (!document.querySelector(".final-photo-section")) {
      var photoSection = document.createElement("div");
      photoSection.className = "final-photo-section";
      artboard.appendChild(photoSection);
    }

    var finalSection = document.querySelector(".final-countdown-section");
    if (!finalSection) {
      finalSection = document.createElement("div");
      finalSection.className = "final-countdown-section";
      finalSection.innerHTML = [
        '<img class="final-countdown-flower" src="./Макет №1_files/flower.png" alt="">',
        '<div class="final-countdown-title">до встречи<br>осталось:</div>',
        '<div class="final-countdown">',
        '<div><div class="final-countdown__value" data-final-countdown-part="days">0</div><div class="final-countdown__label">дней</div></div>',
        '<div><div class="final-countdown__value" data-final-countdown-part="hours">00</div><div class="final-countdown__label">часов</div></div>',
        '<div><div class="final-countdown__value" data-final-countdown-part="minutes">00</div><div class="final-countdown__label">минут</div></div>',
        '<div><div class="final-countdown__value" data-final-countdown-part="seconds">00</div><div class="final-countdown__label">секунд</div></div>',
        '</div>'
      ].join("");
      artboard.appendChild(finalSection);
    }

    var countdown = document.querySelector(".custom-countdown");
    if (!document.querySelector(".custom-countdown-title")) {
      var title = document.createElement("div");
      title.className = "custom-countdown-title";
      title.innerHTML = "до встречи<br>осталось:";
      artboard.appendChild(title);
    }

    if (!countdown) {
      countdown = document.createElement("div");
      countdown.className = "custom-countdown";
      countdown.innerHTML = [
        '<div><div class="custom-countdown__value" data-countdown-part="days">0</div><div class="custom-countdown__label">дней</div></div>',
        '<div><div class="custom-countdown__value" data-countdown-part="hours">00</div><div class="custom-countdown__label">часов</div></div>',
        '<div><div class="custom-countdown__value" data-countdown-part="minutes">00</div><div class="custom-countdown__label">минут</div></div>',
        '<div><div class="custom-countdown__value" data-countdown-part="seconds">00</div><div class="custom-countdown__label">секунд</div></div>'
      ].join("");
      artboard.appendChild(countdown);
    }

    var target = new Date(2026, 7, 6, 0, 0, 0);

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function update() {
      var diff = Math.max(0, target.getTime() - Date.now());
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor(diff / 3600000) % 24;
      var minutes = Math.floor(diff / 60000) % 60;
      var seconds = Math.floor(diff / 1000) % 60;

      countdown.querySelector("[data-countdown-part='days']").textContent = String(days);
      countdown.querySelector("[data-countdown-part='hours']").textContent = pad(hours);
      countdown.querySelector("[data-countdown-part='minutes']").textContent = pad(minutes);
      countdown.querySelector("[data-countdown-part='seconds']").textContent = pad(seconds);
      finalSection.querySelector("[data-final-countdown-part='days']").textContent = String(days);
      finalSection.querySelector("[data-final-countdown-part='hours']").textContent = pad(hours);
      finalSection.querySelector("[data-final-countdown-part='minutes']").textContent = pad(minutes);
      finalSection.querySelector("[data-final-countdown-part='seconds']").textContent = pad(seconds);
    }

    update();
    window.setInterval(update, 1000);
  }

  function enforceMainBlockHeight() {
    var artboard = document.querySelector("#rec867221430 .t396__artboard");
    var heightStyle = document.querySelector("#custom-main-height-override");
    if (!heightStyle) {
      heightStyle = document.createElement("style");
      heightStyle.id = "custom-main-height-override";
    }
    heightStyle.textContent = [
      "#rec867221430{height:calc(4970px + (100vw * 1.36) + 440px)!important;min-height:calc(4970px + (100vw * 1.36) + 440px)!important;overflow:hidden!important}",
      "#rec867221430 .t396__artboard,#rec867221430 .t396__carrier,#rec867221430 .t396__filter{height:calc(4970px + (100vw * 1.36) + 440px)!important;min-height:calc(4970px + (100vw * 1.36) + 440px)!important;overflow:hidden!important}"
    ].join("");
    (artboard || document.body || document.head).appendChild(heightStyle);

    var nodes = document.querySelectorAll("#rec867221430, #rec867221430 .t396__artboard, #rec867221430 .t396__carrier, #rec867221430 .t396__filter");
    nodes.forEach(function (node) {
      node.style.setProperty("height", "calc(4970px + (100vw * 1.36) + 440px)", "important");
      node.style.setProperty("min-height", "calc(4970px + (100vw * 1.36) + 440px)", "important");
      node.style.setProperty("overflow", "hidden", "important");
    });
  }

  ready(function () {
    document.body.classList.remove("desktop-invite-frame");
    document.querySelectorAll(".desktop-invite-iframe,#rec1578292001").forEach(function (node) {
      node.remove();
    });

    setText("1741214381625", "Вы приглашены на свадьбу");
    setText("1739745901165", "ИВАНА<br>и АЛЁНЫ");
    setText("1740437607315", "и АЛЁНЫ<br>ПРИГЛАШЕНИЕ");
    setText("1739747157108", "06 / 08 / 2026");
    setText("1740945705061", "ДОРОГИЕ ГОСТИ!");
    setText("1740945234453", "Один день в этом году станет для нас особенно важным, и мы хотим провести его в кругу близких и друзей! Приглашаем вас на наше событие - рождение нашей семьи!<span class=\"wedding-date-inline\">06 / 08 / 2026</span>");
    setText("1740943609643", "ГК &quot;Ялта&quot;<br>Пермский муниципальный округ,<br>деревня Берег Камы, 20А");
    setText("1740606292560", "место проведения");
    setText("1740943406896", "ТАЙМИНГ ДНЯ");
    setText("1740943489903", "--:--");
    setText("1740943541063", "Сбор гостей");
    setText("1740943443300", "--:--");
    setText("1740943550085", "Выездная церемония");
    setText("1740943453484", "--:--");
    setText("1740943560214", "Свадебный ужин");
    setText("1740606477868", "--:--");
    setText("1740943498803", "Завершение вечера");
    setText("1740950645221", "ДРЕСС-КОД");
    setText("1740950749498", "Будем благодарны, если вы поддержите нашу цветовую палитру в своих нарядах.");
    setText("1740950740489", "Дорогие дамы, избегайте белых платьев. Невеста - одна.<br><br>Мужчины: брюки + рубашка/поло, без пиджаков!");
    setText("1740950458035", "АНКЕТА ГОСТЯ");
    setText("1740948279142", "");
    setText("1740951060629", "ПОЖЕЛАНИЯ");
    setText("1740951164506", "Не ломайте голову над подарком, мы будем рады вашим пожеланиям в конвертах, которые помогут исполнить наши мечты.<br><br>Будем благодарны, если воздержитесь от множественных криков &quot;Горько!&quot; - у нас сладко!<br><br>Пожалуйста, оставьте своих малышей в надежных руках на вечер торжества, так как наша локация не предполагает детской зоны и аниматоров.<br><br>Мы о вас позаботились и заказали трансфер<br>Время и место отправления трансфера: ....");
    setText("1740951436649", "КОНТАКТЫ<br>ВЕДУЩЕГО");
    setText("1740948052750", "По всем вопросам, связанным с нашим торжественным вечером, обращаться к нашему ведущему - Евгений.<br><br>Номер телефона и ссылка на соцсети появятся позже.");
    setText("1740606463738", "до встречи<br>осталось:");
    replaceImage("1740946049775", "./Макет №1_files/middle-photo.jpg");
    replaceImage("1740951281738", "./Макет №1_files/final-photo.png");
    replaceImage("1740951541898", "./Макет №1_files/flower.png");
    setFormHtml();
    addDresscodeGallery();
    startCountdown();
    enforceMainBlockHeight();
    var heightFixes = 0;
    var heightFixInterval = window.setInterval(function () {
      heightFixes += 1;
      enforceMainBlockHeight();
      if (heightFixes >= 12) {
        window.clearInterval(heightFixInterval);
      }
    }, 500);

    var audio = document.createElement("audio");
    audio.src = "./music.mp3";
    audio.loop = true;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "");
    audio.setAttribute("webkit-playsinline", "");
    document.body.appendChild(audio);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "music-toggle";
    button.textContent = "Включить музыку";
    button.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () {
          button.textContent = "Выключить музыку";
        }).catch(function () {
          button.textContent = "Ошибка музыки";
        });
      } else {
        audio.pause();
        button.textContent = "Включить музыку";
      }
    });
    document.body.appendChild(button);

    var revealTargets = Array.prototype.slice.call(document.querySelectorAll(
      "#rec867221430 .t396__elem[data-elem-type='text']"
    ));
    revealTargets.forEach(function (node, index) {
      if (index > 2) {
        node.classList.add("invite-reveal");
      }
    });

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach(function (node) {
        node.classList.add("invite-reveal--visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("invite-reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    document.querySelectorAll(".invite-reveal").forEach(function (node) {
      observer.observe(node);
    });
  });
})();
