/* Typography scaling handled cleanly via CSS to prevent 300ms layout jitter */
(function(){
  if (!document.getElementById('tvtypefix')) {
    var st = document.createElement('style');
    st.id = 'tvtypefix';
    st.textContent = '#app h1{letter-spacing:-0.015em} #app .hd h1{font-size:clamp(26px,3vw,34px);line-height:1.25} #app h2{line-height:1.3} #app h3{line-height:1.35}';
    document.head.appendChild(st);
  }
})();
