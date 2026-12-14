(() => {
  'use strict';
  const players=[...document.querySelectorAll('details.skill-video')];
  for(const root of players) {
    const links=[...root.querySelectorAll('.sv-lang')];
    const panels=[...root.querySelectorAll('.sv-panel')];
    const pause=()=>panels.forEach(p=>p.querySelector('video').pause());
    for(const link of links) {
      link.setAttribute('role','button');
      link.addEventListener('keydown',e=>{
        if(e.key===' '){ e.preventDefault(); link.click(); }
      });
      link.addEventListener('click',e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        e.preventDefault();
        if(link.getAttribute('aria-pressed')==='true')return;
        pause();
        for(const panel of panels)panel.hidden=panel.lang!==link.dataset.lang;
        for(const item of links)item.setAttribute('aria-pressed',String(item===link));
      });
    }
    root.addEventListener('toggle',()=>{if(!root.open)pause();});
    const task=root.closest('.c-task');
    if(task) {
      task.addEventListener('toggle',()=>{if(!task.open)pause();});
      task.querySelector('[data-reset]')?.addEventListener('click',()=>{
        pause();
        panels.forEach(p=>{
          const v=p.querySelector('video');
          if(v.readyState)v.currentTime=0;
          p.querySelector('details').open=false;
        });
        root.open=false;
      });
    }
    for(const video of root.querySelectorAll('video')){
      video.addEventListener('play',()=>{
        for(const other of players)if(other!==root)other.querySelectorAll('video').forEach(el=>el.pause());
      });
    }
  }
})();
