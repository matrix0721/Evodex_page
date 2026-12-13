const $ = selector => document.querySelector(selector);
for (const [title,gpt,ds] of [['DexJoCo · Rand-Full',81.8,65.5],['Bench2Dex',57.7,23.1],['HandsOn · Core-50',48,20.7]]) {
  const chart = document.createElement('article');
  chart.innerHTML = '<h3>'+title+'</h3>'+[gpt,ds].map(v=>'<div class="bar"><i style="width:'+v+'%"></i>'+v.toFixed(1)+'%</div>').join('');
  $('.charts').append(chart);
}
const links = [...document.querySelectorAll('nav a')];
function highlight(){
  const current = innerHeight+scrollY>=document.documentElement.scrollHeight-2 ? links.at(-1) :
    links.filter(link=>$(link.hash).getBoundingClientRect().top<125).at(-1);
  links.forEach(link=>link.classList.toggle('active',link===current));
}
addEventListener('scroll',highlight,{passive:true});
highlight();

let playing;
function focusPlayer(player) {
  if(playing && playing!==player) playing.pause();
  playing=player;
}

const film = $('#film');
const overview = $('#film video');
$('#watch-film').addEventListener('click', event => {
  if (!film.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!overview.src) overview.src = event.currentTarget.href;
  film.showModal();
  overview.play().catch(() => overview.focus());
});
overview.onplay = () => focusPlayer(overview);
film.onclose = () => overview.pause();
film.onclick = event => {
  if (event.target === film) film.close();
};

for(const [file,title,duration,portrait] of demos){
  const tile=document.createElement('div');
  tile.className='demo';
  tile.innerHTML='<div class="screen"><button aria-label="Play '+title+'"><img loading="lazy" alt="" src="'+"videos/"+file+".jpg"+'"><span class="circle"><svg><use href="#play"/></svg></span><time>'+duration+'</time></button></div><strong>'+title+'</strong>';
  if(portrait) tile.classList.add('recording');
  const button=tile.querySelector('button');
  button.onclick=()=>{
    const video=document.createElement('video');
    video.controls=true;
    video.playsInline=true;
    video.setAttribute('aria-label',title);
    video.src='videos/'+file+'.mp4';
    video.onplay=()=>focusPlayer(video);
    video.onended=()=>video.replaceWith(button);
    button.replaceWith(video);
    video.focus({preventScroll:true});
    video.play().catch(()=>{});
  };
  $('.gallery').append(tile);
}


