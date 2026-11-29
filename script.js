const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

/* ELORIA guide: contextual site tour with optional browser speech synthesis */
(() => {
  const launcher=document.getElementById('guide-launcher');
  const stage=document.getElementById('guide-stage');
  const backdrop=document.getElementById('guide-backdrop');
  if(!launcher||!stage||!backdrop)return;
  const title=document.getElementById('guide-title');
  const caption=document.getElementById('guide-caption');
  const next=document.getElementById('guide-next');
  const repeat=document.getElementById('guide-repeat');
  const voice=document.getElementById('guide-voice');
  const progress=document.getElementById('guide-progress-fill');
  const steps=[
    {title:'Ravie de vous rencontrer.',text:'Bienvenue chez ELORIA. Je suis votre guide et je vais vous faire découvrir notre univers en quelques étapes.',target:null,next:'Découvrir ELORIA'},
    {title:'Une vision, plusieurs expertises.',text:'ELORIA accompagne les projets avec du conseil, de la stratégie et des solutions numériques. Découvrez notre approche et nos domaines d’intervention.',target:'#expertises',next:'Voir les applications'},
    {title:'Les outils ELORIA Digital.',text:'Trois applications composent notre espace numérique : Tableau, Distrib et RPG Polygone. Leurs accès seront ouverts dès qu’ils seront disponibles.',target:'#applications',next:'Nous contacter'},
    {title:'Et maintenant, parlons de votre projet.',text:'Vous souhaitez poser une question ou imaginer une collaboration ? Retrouvez les informations pour prendre contact avec ELORIA.',target:'#contact',next:'Terminer'}
  ];
  let index=0,voiceOn=true;
  function speak(){if(!voiceOn||!('speechSynthesis'in window))return;window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(caption.textContent);utterance.lang='fr-FR';utterance.rate=.96;utterance.pitch=1.04;stage.classList.add('is-speaking');utterance.onend=()=>stage.classList.remove('is-speaking');utterance.onerror=()=>stage.classList.remove('is-speaking');window.speechSynthesis.speak(utterance);}
  function render(){const step=steps[index];title.textContent=step.title;caption.textContent=step.text;next.innerHTML=step.next+' <span>→</span>';progress.style.width=((index+1)/steps.length*100)+'%';stage.classList.remove('is-speaking');}
  function open(){stage.hidden=false;backdrop.hidden=false;launcher.setAttribute('aria-expanded','true');document.body.classList.add('guide-open');index=0;render();setTimeout(speak,450);}
  function close(){if('speechSynthesis'in window)window.speechSynthesis.cancel();stage.classList.remove('is-speaking');stage.hidden=true;backdrop.hidden=true;launcher.setAttribute('aria-expanded','false');document.body.classList.remove('guide-open');launcher.focus();}
  function goToStep(){if(index<steps.length-1){index++;render();const target=steps[index].target;if(target){const el=document.querySelector(target);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('guide-highlight');setTimeout(()=>el.classList.remove('guide-highlight'),1800);}}speak();}else close();}
  launcher.addEventListener('click',open);document.getElementById('guide-close').addEventListener('click',close);backdrop.addEventListener('click',close);next.addEventListener('click',goToStep);repeat.addEventListener('click',speak);
  voice.addEventListener('click',()=>{voiceOn=!voiceOn;voice.textContent=voiceOn?'Son activé':'Son désactivé';voice.setAttribute('aria-pressed',String(voiceOn));if(!voiceOn&&'speechSynthesis'in window)window.speechSynthesis.cancel();else speak();});
  document.querySelectorAll('[data-guide-topic]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.guideTopic;const map={expertises:1,applications:2,contact:3};index=map[key];render();const target=steps[index].target;document.querySelector(target)?.scrollIntoView({behavior:'smooth',block:'center'});speak();}));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!stage.hidden)close();});
})();
