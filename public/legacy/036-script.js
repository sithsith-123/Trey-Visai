
/* no ripple on nav items (it clipped the underline) */
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#app .nv'))setTimeout(function(){document.querySelectorAll('#app .nv .tvripple').forEach(function(x){x.remove()})},0)},true);
