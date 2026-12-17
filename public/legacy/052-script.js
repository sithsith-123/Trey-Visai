(function(){
var prev=VIEWS.pf;
// ponytail: iframe 3D-book isolator neutralized (see 044). Passthrough.
VIEWS.pf=function(){return prev()};
})();
