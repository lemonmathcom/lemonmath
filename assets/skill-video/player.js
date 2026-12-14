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
    // Optional captions outside the picture leave the maths unobstructed.
    const videos=panels.map(panel=>panel.querySelector('video'));
    if(videos.every(video=>video.textTracks?.[0])) {
      const button=document.createElement('button');
      const vi=document.documentElement.lang.startsWith('vi');
      button.type='button';
      button.className='sv-lang sv-cc';
      button.textContent=vi?'Phụ đề dưới video':'Captions below';
      button.setAttribute('aria-pressed','false');
      const captions=videos.map(video=>{
        const track=video.textTracks[0];
        const line=document.createElement('div');
        line.className='sv-caption';
        line.hidden=true;
        video.after(line);
        const refresh=()=>{
          if(line.hidden)return;
          const cue=track.activeCues?.[0];
          line.textContent=cue ? cue.text.replace(/\s+/g,' ') : '';
        };
        track.addEventListener('cuechange',refresh);
        video.addEventListener('seeked',refresh);
        video.querySelector('track').addEventListener('error',()=>{
          line.textContent=video.parentElement.lang==='vi'?'Hãy mở lời thuyết minh bên dưới.':'Open the transcript below.';
        });
        return {video,track,line,refresh};
      });
      const toggle=on=>{
        button.setAttribute('aria-pressed',String(on));
        for(const {track,line,refresh} of captions) {
          line.hidden=!on;
          if(on)track.mode='hidden';
          else if(track.mode==='hidden')track.mode='disabled';
          refresh();
        }
      };
      button.addEventListener('click',()=>toggle(button.getAttribute('aria-pressed')!=='true'));
      for(const {video,track} of captions){
        video.textTracks.addEventListener('change',()=>{
          if(track.mode==='showing' && button.getAttribute('aria-pressed')==='true')toggle(false);
        });
      }
      root.querySelector('.sv-switch').append(button);
    }
    const speed=document.createElement('label');
    speed.className='sv-speed';
    const vi=document.documentElement.lang.startsWith('vi');
    speed.textContent=vi?'Tốc độ':'Speed';
    const select=document.createElement('select');
    const display=value=>(vi?String(value).replace('.',','):String(value))+'×';
    for(const value of [0.8,0.9,1,1.15,1.25]){
      select.add(new Option(display(value),String(value),value===1,value===1));
    }
    const applyRate=rate=>{
      for(const video of videos){
        video.preservesPitch=true;
        if(video.defaultPlaybackRate!==rate)video.defaultPlaybackRate=rate;
        if(video.playbackRate!==rate)video.playbackRate=rate;
      }
    };
    select.addEventListener('change',()=>applyRate(Number(select.value)));
    for(const video of videos)video.addEventListener('ratechange',()=>{
      if(video.closest('.sv-panel').hidden)return;
      const rate=video.playbackRate;
      if(rate<=0||Math.abs(rate-Number(select.value))<0.0001)return;
      if(![...select.options].some(o=>Number(o.value)===rate))select.add(new Option(display(rate),String(rate)));
      select.value=String(rate);
      applyRate(rate);
    });
    speed.append(select);
    root.querySelector('.sv-switch').append(speed);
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
