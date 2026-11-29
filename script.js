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


/* Tellus search shell — ready for a future search/API connection */
(() => {
 const launcher=document.getElementById('tellus-launcher'),panel=document.getElementById('tellus-panel'),backdrop=document.getElementById('tellus-backdrop'),close=document.getElementById('tellus-close'),form=document.getElementById('tellus-search-form'),input=document.getElementById('tellus-query'),result=document.getElementById('tellus-result');
 if(!launcher||!panel||!backdrop)return;
 const open=()=>{panel.hidden=false;backdrop.hidden=false;document.body.style.overflow='hidden';setTimeout(()=>input.focus(),80)};
 const shut=()=>{panel.hidden=true;backdrop.hidden=true;document.body.style.overflow='';launcher.focus()};
 launcher.addEventListener('click',open);close.addEventListener('click',shut);backdrop.addEventListener('click',shut);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)shut()});
 document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.query;input.focus()}));
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q){input.focus();return;}result.textContent='La recherche Tellus sera activée avec l’ouverture de la plateforme. Votre demande « '+q+' » illustre le type de question que le moteur pourra traiter à partir des données publiques et de vos espaces autorisés.';});
})();
