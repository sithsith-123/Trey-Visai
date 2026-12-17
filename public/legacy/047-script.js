
/* Anti-flicker: apply translation + heading sizes in the same frame as render, before the browser paints */
(function(){var _r=render;render=function(){_r.apply(this,arguments);try{if(typeof tvApply=='function')tvApply()}catch(e){}};window.render=render})();
