// Loads the game scripts into ONE private scope, so typing S, save() or any other game name in the browser console finds nothing.
// (Players can still edit their save file or the page's code with DevTools; this only hides the live game state.)
(function(){
  var me=document.currentScript,files=me.getAttribute("data-files").split(",");
  var early=function(t,f,o){if(t==="load"&&document.readyState==="complete")setTimeout(f,0);else window.addEventListener(t,f,o)};
  Promise.all(files.map(function(f){return fetch(f).then(function(r){if(!r.ok)throw new Error(f+" "+r.status);return r.text()})})).then(function(src){
    var code="var addEventListener=arguments[0];\n"+src.map(function(s,i){return "//# file "+files[i]+"\n"+s}).join("\n;\n");
    new Function(code)(early);
  }).catch(function(e){console.error("The game could not start:",e);document.body.insertAdjacentHTML("afterbegin","<p style='padding:1em;font:16px sans-serif'>The game could not load. Please refresh.</p>")});
})();
