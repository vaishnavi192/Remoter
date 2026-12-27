const jobs=[
{title:'Developer Advocate',company:'AI DevTools Startup',type:'Remote • Full-time',tags:'DevRel, Content, Community'},
{title:'Community Manager',company:'Open Source SaaS',type:'Remote • Contract',tags:'Community, Events, Writing'},
{title:'Growth Content Lead',company:'Fintech Startup',type:'Remote • Full-time',tags:'Growth, Storytelling, Social'},
{title:'Product Support Specialist',company:'SaaS Platform',type:'Remote • Full-time',tags:'Support, Communication, Product'}];
document.getElementById('jobList').innerHTML=jobs.map(j=>`<div class="job"><div><h3>${j.title}</h3><p>${j.company} — ${j.type}</p><small>${j.tags}</small></div><button class="btn" onclick="alert('3 free applications included. Join waitlist first.')">Apply</button></div>`).join('');
document.getElementById('waitForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);localStorage.setItem('beyondhiring-waitlist',JSON.stringify([...data.values()]));document.getElementById('msg').textContent='You are on the waitlist. Proof over resume.';e.target.reset();});
