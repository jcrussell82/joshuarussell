/* Decide which way the page slides. Loaded in <head> (not deferred) so it can
   label the incoming transition before the first frame is shown.
   Order left to right: Impact (-1), Home (0), Playground (1). */
(function(){
  function place(u){
    try{var p=new URL(u,location.href).pathname.toLowerCase();}catch(e){return null;}
    if(/(^|\/)impact(\/|\.html)?$/.test(p)||/\/impact\/index\.html$/.test(p))return -1;
    if(/(^|\/)playground(\/|\.html)?$/.test(p)||/\/playground\/index\.html$/.test(p))return 1;
    if(/(^\/$|\/index\.html$)/.test(p)&&!/(portfolio|about|contact|impact|playground)/.test(p))return 0;
    return null;
  }
  window.addEventListener('pagereveal',function(e){
    if(!e.viewTransition)return;
    var a=window.navigation&&navigation.activation;
    var from=a&&a.from&&place(a.from.url),to=a&&a.entry&&place(a.entry.url);
    if(from==null||to==null||from===to){e.viewTransition.skipTransition();return;}
    e.viewTransition.types.add(to>from?'slide-left':'slide-right');
  });
})();
