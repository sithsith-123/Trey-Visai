(function(){
var old=VIEWS.pf;
// ponytail: landing consolidated into 022's clean hero. 044/051/052 3D-book
// wrappers were removed (three stacked monkey-patches caused the overlap "glitch").
// Passthrough kept so manifest load order stays safe.
VIEWS.pf=function(){return old()};
})();
