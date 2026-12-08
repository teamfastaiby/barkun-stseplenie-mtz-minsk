(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var PH="+375 (29) 526-30-20", WA="https://wa.me/375295263020";

  /* появление блоков */
  var items=$$(".r");
  if(!reduce && "IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    items.forEach(function(el){io.observe(el)});
  } else { items.forEach(function(el){el.classList.add("in")}); }

  /* мобильное меню */
  var bg=$(".bg"), mn=$(".mnav");
  if(bg&&mn){ bg.addEventListener("click",function(){ mn.classList.toggle("on"); }); }

  /* выбор причины и места — собираем заявку */
  var picks=$$(".pick button"), model=$("#rModel"), place=$("#rPlace"), msg=$("#rMsg"), go=$("#rGo"), ok=$("#rOk");
  function sel(btn){
    var group=btn.parentNode;
    $$("button",group).forEach(function(b){b.classList.remove("on")});
    btn.classList.add("on");
  }
  picks.forEach(function(b){ b.addEventListener("click",function(){ sel(b); }); });

  function build(){
    var reasons=$$(".pick button.on").map(function(b){return b.textContent.trim()}).join(", ");
    var m=model?model.value:"";
    var nm=$("#rName"), ph=$("#rPhone");
    var parts=["Заявка с сайта"];
    if(nm&&nm.value.trim()) parts.push("Имя: "+nm.value.trim());
    if(ph&&ph.value.trim()) parts.push("Телефон: "+ph.value.trim());
    parts.push("Модель: "+(m||"не указана"));
    if(reasons) parts.push("Беспокоит: "+reasons);
    if(place&&place.value) parts.push("Где ремонт: "+place.value);
    if(msg&&msg.value.trim()) parts.push("Комментарий: "+msg.value.trim());
    return parts.join("\n");
  }
  if(go){
    go.addEventListener("click",function(e){
      e.preventDefault();
      var text=encodeURIComponent(build());
      window.open(WA+"?text="+text,"_blank","noopener");
      if(ok) ok.classList.add("on");
    });
  }

  /* телефоны в подвале и кнопки «позвонить» */
  $$("[data-wa]").forEach(function(a){ a.href=WA; });
  $$("[data-tel]").forEach(function(a){ a.href="tel:+375295263020"; });
  $$(".yr").forEach(function(e){ e.textContent=new Date().getFullYear(); });
})();
