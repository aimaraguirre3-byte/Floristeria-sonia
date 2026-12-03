(function(){var D=window.FS_DATOS||{};
 var map={titular:D.titular,nif:D.nif,direccion:D.direccion,email:D.email,telefono:D.telefono,dominio:D.dominio||location.origin};
 document.querySelectorAll('[data-k]').forEach(function(e){var v=map[e.dataset.k];if(v){e.textContent=v}else{e.textContent='pendiente de completar';e.className='pend'}});
 var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();})();
