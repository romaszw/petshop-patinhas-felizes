/* Patinhas Felizes - funções em JavaScript */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}, ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};

/* ---- Acessibilidade: tamanho da letra e alto contraste ---- */
let tam=parseInt(ler('tam')||'100',10);
const aplicaTam=()=>{document.documentElement.style.fontSize=tam+'%';guardar('tam',tam)};
aplicaTam();
$('#fonte-mais').onclick=()=>{tam=Math.min(150,tam+10);aplicaTam()};
$('#fonte-menos').onclick=()=>{tam=Math.max(80,tam-10);aplicaTam()};
const btnC=$('#contraste');
const aplicaC=on=>{document.body.classList.toggle('alto',on);btnC.setAttribute('aria-pressed',on);guardar('alto',on)};
aplicaC(ler('alto')==='true');
btnC.onclick=()=>aplicaC(!document.body.classList.contains('alto'));

/* ---- Funções temporais: saudação, relógio e aberto/fechado ---- */
function aberto(d){const h=d.getHours()+d.getMinutes()/60,s=d.getDay();return s>=1&&s<=5?h>=8&&h<18:s===6&&h>=8&&h<14}
function atualizaTempo(){
  const d=new Date(), h=d.getHours();
  const sd=$('#saudacao'); if(sd) sd.textContent=(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+'! Bem-vindo à Patinhas Felizes';
  $('#relogio').textContent=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'})+' • '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  const st=$('#status'), ab=aberto(d); st.textContent=ab?'Aberto agora':'Fechado agora'; st.className='badge '+(ab?'bg-success':'bg-danger');
}
atualizaTempo(); setInterval(atualizaTempo,30000);

/* ---- Filtro de produtos ---- */
const fs=$$('.filtro');
fs.forEach(b=>b.onclick=()=>{
  fs.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});
  let n=0; $$('.produto').forEach(p=>{const ok=b.dataset.filtro==='todos'||p.dataset.cat.split(' ').includes(b.dataset.filtro);p.classList.toggle('d-none',!ok);if(ok)n++});
  $('#contagem').textContent=n+' produto(s) exibido(s).';
});

/* ---- Contato ---- */
const fc=$('#contato');
if(fc) fc.onsubmit=e=>{e.preventDefault();fc.classList.add('was-validated');if(!fc.checkValidity())return;
  const o=$('#cok');o.textContent='Mensagem enviada (simulação). Obrigado!';o.classList.remove('d-none');fc.reset();fc.classList.remove('was-validated')};

/* ---- Formulário de cadastro e agendamento ---- */
const f=$('#form');
if(f){
  const mascara=(id,fn)=>$(id).addEventListener('input',e=>e.target.value=fn(e.target.value.replace(/\D/g,'')));
  mascara('#cpf',v=>v.slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2'));
  mascara('#tel',v=>v.slice(0,11).replace(/(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d{1,4})$/,'$1-$2'));
  mascara('#cep',v=>v.slice(0,8).replace(/(\d{5})(\d)/,'$1-$2'));
  function cpfOk(c){c=c.replace(/\D/g,'');if(c.length!==11||/^(\d)\1+$/.test(c))return false;
    for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=c[i]*(t+1-i);if(((s*10)%11)%10!=c[t])return false}return true}
  const msg=(el,m)=>{el.setCustomValidity(m);const fb=el.parentElement.querySelector('.invalid-feedback');if(fb)fb.textContent=m||el.validationMessage};
  $('#cpf').addEventListener('input',e=>msg(e.target,cpfOk(e.target.value)||!e.target.value?'':'CPF inválido'));
  /* Calendário: bloqueia datas passadas e domingos; gera horários conforme o dia */
  const dt=$('#data'); const hoje=new Date(); dt.min=new Date(hoje.getTime()-hoje.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  dt.addEventListener('change',()=>{
    const d=new Date(dt.value+'T12:00'), sel=$('#hora'); sel.innerHTML='';
    if(d.getDay()===0){msg(dt,'Fechado aos domingos. Escolha outro dia.');sel.innerHTML='<option value="">Sem horários</option>';return}
    msg(dt,'');const fim=d.getDay()===6?14:18; sel.add(new Option('Selecione',''));
    for(let h=8;h<fim;h++)['00','30'].forEach(m=>sel.add(new Option(h+':'+m,h+':'+m)));
  });
  const preco={banho:{P:40,M:60,G:80},tosa:{P:50,M:70,G:90}};
  f.addEventListener('submit',e=>{
    e.preventDefault(); const servs=$$('.serv:checked').map(x=>x.value);
    $('#eserv').textContent=servs.length?'':'Escolha ao menos um serviço.';
    f.classList.add('was-validated');
    if(!f.checkValidity()||!servs.length){const p=f.querySelector(':invalid')||$('.serv');p.focus();return}
    const porte=$('#porte').value, tele=$('#mt').checked;
    const total=servs.reduce((s,x)=>s+preco[x][porte],0)+(tele?15:0);
    const dados=[['Cliente',$('#nome').value],['Pet',$('#pet').value+' ('+$('#especie').value+', '+$('#idade').value+' ano(s))'],
      ['Serviço(s)',servs.join(' e ')],['Método',f.metodo.value],['Data e hora',new Date($('#data').value+'T12:00').toLocaleDateString('pt-BR')+' às '+$('#hora').value],
      ['Valor estimado','R$ '+total.toFixed(2).replace('.',',')]];
    const r=$('#resumo'); r.replaceChildren(); const h=document.createElement('h2'); h.className='h5'; h.textContent='Agendamento confirmado (simulação)'; r.append(h);
    dados.forEach(([k,v])=>{const p=document.createElement('p');p.className='mb-1';const b=document.createElement('strong');b.textContent=k+': ';p.append(b,document.createTextNode(v));r.append(p)}); /* textContent evita inserção de código */
    r.classList.remove('d-none'); r.focus(); guardar('ultimoAgendamento',JSON.stringify(dados));
  });
  f.addEventListener('reset',()=>{f.classList.remove('was-validated');$('#resumo').classList.add('d-none')});
}
