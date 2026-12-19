// 할 일 저장과 날짜 계산을 세 화면이 함께 쓴다. 데이터는 이 브라우저의 localStorage 에만 남는다.
const KEY = 'todo-sian-v1';
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysLeft = s => Math.round((parse(s) - today()) / 86400000);
const fmtDate = s => { const d = parse(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${WD[d.getDay()]})`; };
const fmtShort = s => { const d = parse(s); return `${d.getMonth() + 1}.${d.getDate()}`; };
const fmtTime = t => { const [h, m] = t.split(':').map(Number); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${pad(m)}`; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function seed() {
  const t = today(), d = n => ymd(addDays(t, n));
  return [
    { id: 1, title: '아침 운동 30분', start: d(0), due: d(0), time: '07:00', done: true },
    { id: 2, title: '세미나 발표 자료 만들기', start: d(0), due: d(3), time: '10:00', done: false },
    { id: 3, title: '장보기 목록 정리', start: d(-1), due: d(0), time: '18:00', done: false },
    { id: 4, title: '도서관 책 반납', start: d(1), due: d(1), time: '21:00', done: false },
  ];
}
function loadTodos() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(v)) return v;
  } catch (e) {}
  const s = seed(); saveTodos(s); return s;
}
function saveTodos(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
