
/* Use the site's fonts inside the roadmap page (iframe) */
setInterval(function(){var f=document.getElementById('rmf');if(!f)return;var d;try{d=f.contentDocument}catch(e){return}
 if(!d||!d.head||d.getElementById('tvfonts'))return;
 var l=d.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Kantumruy+Pro:wght@400;500;600;700&display=swap';d.head.appendChild(l);
 var s=d.createElement('style');s.id='tvfonts';
 s.textContent='body,body *{font-family:"Plus Jakarta Sans","Kantumruy Pro",system-ui,-apple-system,sans-serif!important;font-weight:400!important}'+
 'body{font-size:17px!important;line-height:1.85!important}p,li,a,span,div{font-size:inherit}'+
 'h1{font-size:34px!important}h2{font-size:25px!important}h3{font-size:19px!important}'+
 'h1,h2{font-family:"Plus Jakarta Sans","Kantumruy Pro",system-ui,sans-serif!important;font-weight:500!important;letter-spacing:-.015em}'+
 'h3,h4,b,strong,th,nav b,button,.stat b,.item h4,.box h3,.tp h4,.ring small,.node text{font-family:"Plus Jakarta Sans","Kantumruy Pro",system-ui,-apple-system,sans-serif!important},font-weight:500!important}'+
 '.chip{font-size:13px!important;font-weight:500!important}';
 d.head.appendChild(s)},150);
