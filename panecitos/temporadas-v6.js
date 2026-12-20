// Programación de pedidos: fechas inclusivas AAAA-MM-DD, hora de Zihuatanejo.
// null = sin límite. Cambiar únicamente después de confirmar las fechas.
window.DONFER_SEASONS = {
  baguette: {start:'2026-12-19',end:'2027-01-01',outside:'visible'},
  rosca: {start:'2026-12-19',end:'2027-01-05',outside:'visible'}
};
window.DONFER_SEASON = {
  today(date=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).filter(x=>['year','month','day'].includes(x.type)).reduce((a,x)=>(a[x.type]=x.value,a),{})},
  state(cat,date=new Date()){const p=window.DONFER_SEASONS[cat],d=this.today(date),today=d.year+'-'+d.month+'-'+d.day;return !p?'closed':p.start&&today<p.start?'upcoming':p.end&&today>p.end?'closed':'open'},
  notice(cat,state){const p=window.DONFER_SEASONS[cat];if(state==='upcoming')return ['Pedidos disponibles desde '+p.start,'Orders open on '+p.start];if(state==='closed')return ['Temporada finalizada · pedidos cerrados','Season ended · orders closed'];return ['Pedidos abiertos','Orders open']}
};
