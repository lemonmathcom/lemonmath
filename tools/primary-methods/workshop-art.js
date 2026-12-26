module.exports=i=>{
 const a='#126a58',b='#ffba32',c='#344c91';
 const r=(x,y,w,h,t)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+t+'"/>';
 const txt=(x,y,v,t)=>'<text text-anchor="middle" font-size="18" font-weight="bold" x="'+x+'" y="'+y+'" fill="'+t+'">'+v+'</text>';
 let body='';
 if(i===21){for(let x of [80,160,240])body+=r(x-4,20,8,72,a);body+=r(35,90,250,6,a)+r(42,69,76,20,c)+r(51,48,58,20,b)+r(62,27,36,20,a)}
 if(i===22)body='<path d="M60 87L103 20H260L217 87Z" fill="'+a+'"/><path d="M60 87L103 20V87Z" fill="'+b+'"/><path d="M260 20V87H217" fill="none" stroke="'+a+'" stroke-width="2" stroke-dasharray="4 3"/>';
 if(i===23||i===24)[8,1,6,3,5,7,4,9,2].forEach((v,k)=>{const x=108+36*(k%3),y=6+34*Math.floor(k/3);body+=r(x,y,32,30,i===23?k===4?b:a:[2,3,5,7].includes(v)?b:'white')+txt(x+16,y+21,i===23&&k===4?'?':v,i===23&&k!==4?'white':a)});
 if(i===25)['→','→','○','←','←'].forEach((v,k)=>{const x=50+55*k;body+='<circle cx="'+x+'" cy="55" r="22" fill="'+(k<2?a:k===2?'white':b)+'"/>'+txt(x,61,v,k<2?'white':a)});
 if(i===26)for(let n=1;n<=3;n++)for(let j=0;j<n*3;j++){const k=Math.floor(j/n);body+=txt(160+(j-(n*3-1)/2)*26,n*29+5,['●','■','▲'][k],[a,'#bd5d28',c][k])}
 return '<svg viewBox="0 0 320 110" aria-hidden="true">'+body+'</svg>'
};
