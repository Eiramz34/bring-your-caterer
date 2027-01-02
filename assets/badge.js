(function(){
  document.querySelectorAll('[data-badge-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var box=document.getElementById(btn.getAttribute('data-badge-copy'));
      if(!box)return;
      var done=function(){var t=btn.textContent;btn.textContent=btn.getAttribute('data-done')||'Copied';setTimeout(function(){btn.textContent=t},2000)};
      if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(box.value).then(done,function(){box.select();document.execCommand('copy');done()})}
      else{box.select();document.execCommand('copy');done()}
    });
  });
})();
