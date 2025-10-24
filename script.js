
// script.js - simple frontend interactions without backend
document.addEventListener('DOMContentLoaded', ()=>{
  // only run functions that exist on current page
  if(window.initHome) initHome();
  if(window.initNewTask) initNewTask();
  if(window.initStats) initStats();
  if(window.initWeekly) initWeekly();
});

/* Storage helpers */
function loadTasks(){
  const raw = localStorage.getItem('tarefas_v1');
  return raw ? JSON.parse(raw) : [];
}
function saveTasks(arr){ localStorage.setItem('tarefas_v1', JSON.stringify(arr)); }

/* Home page */
function initHome(){
  renderTasks();
  document.getElementById('addBtn')?.addEventListener('click', ()=> location.href='new-task.html');
}
function renderTasks(){
  const list = document.getElementById('taskList');
  if(!list) return;
  const tasks = loadTasks();
  list.innerHTML = '';
  tasks.forEach((t,i)=>{
    const li = document.createElement('li');
    const cb = document.createElement('input');
    cb.type='checkbox'; cb.checked = !!t.done;
    cb.addEventListener('change', ()=>{ t.done = cb.checked; tasks[i]=t; saveTasks(tasks); renderTasks(); });
    const span = document.createElement('span'); span.textContent = t.title || 'Sem título';
    span.style.flex='1';
    const del = document.createElement('button'); del.textContent='✕'; del.className='btn ghost'; del.style.padding='6px 10px';
    del.addEventListener('click', ()=>{ tasks.splice(i,1); saveTasks(tasks); renderTasks(); });
    li.appendChild(cb); li.appendChild(span); li.appendChild(del);
    list.appendChild(li);
  });
}

/* New task page */
function initNewTask(){
  const form = document.getElementById('taskForm');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const t = {
      title: form.title.value,
      desc: form.desc.value,
      date: form.date.value,
      time: form.time.value,
      priority: form.priority.value || 'medium',
      done: false
    };
    const tasks = loadTasks();
    tasks.push(t);
    saveTasks(tasks);
    window.location='home.html';
  });
  // priority buttons
  document.querySelectorAll('.prio-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.prio-btn').forEach(b=>b.style.boxShadow='none');
      btn.style.boxShadow='0 6px 0 rgba(0,0,0,0.4)';
      document.getElementById('priorityInput').value = btn.dataset.val;
    });
  });
}

/* Stats page */
function initStats(){
  const tasks = loadTasks();
  const total = tasks.length;
  const done = tasks.filter(t=>t.done).length;
  const pct = total===0?0: Math.round((done/total)*100);
  const prog = document.querySelector('.progress');
  if(prog) prog.style.setProperty('--pct', pct + '%');
  const pctTxt = document.getElementById('pctTxt'); if(pctTxt) pctTxt.textContent = pct + '%';
  document.getElementById('totalVal') && (document.getElementById('totalVal').textContent = total);
  document.getElementById('pendVal') && (document.getElementById('pendVal').textContent = total - done);
  document.getElementById('doneVal') && (document.getElementById('doneVal').textContent = done);
}

/* Weekly page - simple animation (for demo uses stored weekly values if any) */
function initWeekly(){
  // for demo: derive daily completion from tasks' dates (very simple)
  const days = ['Segunda','Terca','Quarta','Quinta','Sexta','Sabado','Domingo'];
  const bars = document.querySelectorAll('.weekly .bar span');
  // try to load an object from localStorage
  const weekly = JSON.parse(localStorage.getItem('weekly_v1') || '{}');
  bars.forEach((sp,i)=>{
    const val = (weekly[days[i]] || 30) ; // default 30%
    sp.style.width = val + '%';
    sp.textContent = val + '%';
  });
}

/* small helper for "back" buttons */
function goBack(){
  window.history.back();
}
