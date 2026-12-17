
document.querySelectorAll('.tvhero h1').forEach(function(h){h.dataset.tvbig='1'});
new MutationObserver(function(){document.querySelectorAll('.tvhero h1:not([data-tvbig])').forEach(function(h){h.dataset.tvbig='1'})}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('error',function(e){if(/ResizeObserver/.test(e.message||'')){e.stopImmediatePropagation();var d=document.getElementById('tverr');d&&d.remove()}},true);
setInterval(function(){var d=document.getElementById('tverr');if(d&&/ResizeObserver/.test(d.textContent))d.remove()},500);
