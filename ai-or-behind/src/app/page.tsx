"use client";
import { useEffect, useMemo, useState } from "react";

interface Student { id: number; name: string; className: string; }
interface Q { id: number; domain: number; odCode: string; stem: string; options: string[]; }
interface Lesson { domain: number; title: string; subtitle: string; short: string; sections: { title: string; body: string[] }[]; }
interface Topic { id: string; title: string; originalPrompt: string; hint: string; }
interface WrongItem { q: number; odCode: string; stem: string; correctIndex: number; options: string[]; explanation: string; count: number; }
interface AttemptRow { id: number; mode: string; score: number; total: number; createdAt: string; }
interface Strategy { places: { name: string; url: string; role: string; short: string; doThis: string; dont: string }[]; phases: { step: string; title: string; short: string; goal: string; doneWhen: string }[]; domainTips: { domain: number; title: string; tips: string[] }[]; gmetrixChecklist: string[]; sampleGroups: { rank: number; name: string; count: number; pct: number; domains: string; oneLine: string; skills: string; forms: string; trap: string }[]; sampleTestNote: string; drills: { id: string; group: string; title: string; goal: string; steps: string[]; example: string; check: string }[]; practiceTests: { id: string; name: string; short: string; detail: string }[]; practiceTestsNote: string; confusables: { pair: string; oneLine: string }[]; trapForms: string[]; }
interface Boot { students: Student[]; questions: Q[]; lessons: Lesson[]; workshopTopics: Topic[]; rubric: string[]; strategy: Strategy; driveFolderUrl: string; totalStudents: number; storageOk: boolean; storageError: string; storageBackend: string; }
interface PlanTask { id: string; title: string; detail: string; cta: string; tab: "tracnghiem" | "baihoc" | "workshop" | "socausai"; mode?: string; lessonDomain?: number; done: boolean; doneLabel: string; }
interface SmartPlan {
  hasDiagnostic: boolean; diagnosticPct: number | null; totalAttempts: number; totalAnswered: number; totalCorrect: number;
  avgPct: number | null; streak: number; weakestOd: { odCode: string; domain: number; mastery: number; correct: number; wrong: number } | null;
  domainMastery: { domain: number; correct: number; wrong: number; mastery: number | null }[];
  dueWrong: { q: number; odCode: string; stem: string; dueLabel: string; dueNow: boolean }[];
  stillWrongCount: number; today: PlanTask[]; mockEligible: boolean; mockDone: boolean; mockLastPct: number | null;
  badges: { id: string; label: string; earned: boolean; detail: string }[];
}

type Tab = "lotrinh" | "baihoc" | "tracnghiem" | "workshop" | "socausai";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const DOMAIN_NAME: Record<number, string> = { 1: "Lĩnh vực 1", 2: "Lĩnh vực 2", 3: "Lĩnh vực 3", 4: "Lĩnh vực 4" };
const TAB_ICON: Record<Tab, string> = { lotrinh: "★", baihoc: "▤", tracnghiem: "✓", workshop: "✎", socausai: "↺" };
const TAB_LABEL: Record<Tab, string> = { lotrinh: "Lộ trình", baihoc: "Bài học", tracnghiem: "Trắc nghiệm", workshop: "Workshop", socausai: "Sổ câu sai" };

function Ring({ pct, size = 92 }: { pct: number; size?: number }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return (
    <svg className="ring" width={size} height={size} viewBox="0 0 92 92" role="img" aria-label={`Tiến độ ${pct}%`}>
      <circle cx="46" cy="46" r={r} fill="none" stroke="#e2e8f0" strokeWidth="9" />
      <circle cx="46" cy="46" r={r} fill="none" stroke="#ee0033" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} transform="rotate(-90 46 46)" />
      <text x="46" y="51" textAnchor="middle">{pct}%</text>
    </svg>
  );
}

function gradeOf(className: string): number {
  const m = /^\s*(\d+)/.exec(className || "");
  return m ? parseInt(m[1], 10) : 99;
}

export default function Home() {
  const [boot, setBoot] = useState<Boot | null>(null);
  const [err, setErr] = useState("");
  const [studentId, setStudentId] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("lotrinh");
  const [lessonOpen, setLessonOpen] = useState<number | null>(1);
  const [plan, setPlan] = useState<SmartPlan | null>(null);

  // Quiz state
  const [mode, setMode] = useState("chan-doan");
  const [quizQs, setQuizQs] = useState<Q[]>([]);
  const [qi, setQi] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ q: number; chosen: number }[]>([]);
  const [result, setResult] = useState<{ score: number; total: number; wrong: WrongItem[] } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [saveErr, setSaveErr] = useState("");

  // Workshop state
  const [topicId, setTopicId] = useState("");
  const [round1, setRound1] = useState("");
  const [round2, setRound2] = useState("");
  const [improvement, setImprovement] = useState("");
  const [risk, setRisk] = useState("");
  const [rubric, setRubric] = useState<boolean[]>([]);
  const [wsMsg, setWsMsg] = useState("");

  // Wrong book
  const [wrong, setWrong] = useState<WrongItem[]>([]);
  const [attempts, setAttempts] = useState<AttemptRow[]>([]);

  useEffect(() => {
    fetch("/api/bootstrap").then((r) => r.json()).then((b: Boot) => {
      setBoot(b);
      const saved = localStorage.getItem("aob-student");
      if (saved) setStudentId(Number(saved));
      setRubric(b.rubric.map(() => false));
      if (b.workshopTopics[0]) setTopicId(b.workshopTopics[0].id);
    }).catch(() => setErr("Không tải được dữ liệu. Kiểm tra mạng rồi tải lại trang."));
  }, []);

  const student = useMemo(() => boot?.students.find((s) => s.id === studentId) || null, [boot, studentId]);

  async function loadWrong(id: number) {
    const r = await fetch(`/api/attempt?studentId=${id}`).then((x) => x.json()).catch(() => null);
    if (r) { setWrong(r.wrong || []); setAttempts(r.attempts || []); }
  }
  async function loadPlan(id: number) {
    const r = await fetch(`/api/plan?studentId=${id}`).then((x) => x.json()).catch(() => null);
    if (r && !r.error) setPlan(r);
  }
  useEffect(() => { if (studentId) { loadWrong(studentId); loadPlan(studentId); } }, [studentId]);

  function login(id: number) { setStudentId(id); localStorage.setItem("aob-student", String(id)); }

  function pickPool(m: string): Q[] {
    if (!boot) return [];
    let pool = [...boot.questions];
    if (m === "chan-doan") pool = pool.slice(0, 15);
    else if (m === "all" || m === "mock") pool = pool;
    else if (m.startsWith("domain-")) pool = pool.filter((q) => q.domain === Number(m.split("-")[1]));
    else if (m === "on-tap-yeu") {
      const od = plan?.weakestOd?.odCode;
      let p = od ? pool.filter((q) => q.odCode === od) : [];
      if (p.length < 5 && plan?.weakestOd) p = [...p, ...pool.filter((q) => q.domain === plan.weakestOd!.domain && q.odCode !== od)];
      pool = p.slice(0, 5);
      if (pool.length === 0) pool = [...boot.questions].slice(0, 5);
    } else if (m === "sai") {
      const wrongIds = new Set(wrong.map((w) => w.q));
      pool = pool.filter((q) => wrongIds.has(q.id));
    }
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool;
  }

  function startQuiz(m?: string) {
    const useMode = m || mode;
    if (!boot) return;
    if (useMode === "sai" && wrong.length === 0) { alert("Em chưa có câu sai nào. Làm một lượt chẩn đoán trước nhé!"); return; }
    const pool = pickPool(useMode);
    if (pool.length === 0) { alert("Không có câu hỏi cho chế độ này."); return; }
    setMode(useMode);
    setQuizQs(pool); setQi(0); setChosen(null); setAnswers([]); setResult(null); setSaveErr("");
  }

  function doTask(t: PlanTask) {
    if (t.tab === "tracnghiem" && t.mode) { setTab("tracnghiem"); startQuiz(t.mode); return; }
    if (t.tab === "baihoc" && t.lessonDomain) { setLessonOpen(t.lessonDomain); setTab("baihoc"); return; }
    setTab(t.tab);
  }

  function pick(i: number) {
    if (chosen !== null || !quizQs[qi]) return;
    setChosen(i);
    setAnswers((a) => [...a, { q: quizQs[qi].id, chosen: i }]);
  }

  async function next() {
    if (qi + 1 < quizQs.length) { setQi(qi + 1); setChosen(null); return; }
    if (!studentId) return;
    setSubmitting(true);
    const r = await fetch("/api/attempt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentId, mode, answers }) }).then((x) => x.json()).catch(() => null);
    setSubmitting(false);
    if (r && typeof r.score === "number") { setResult(r); setSaveErr(""); loadWrong(studentId); loadPlan(studentId); }
    else if (r?.error) { setSaveErr(r.error); alert(r.error); }
    else { setSaveErr("Nộp bài chưa thành công, em bấm lại nút Nộp bài nhé."); alert("Nộp bài chưa thành công, em bấm lại nút Nộp bài nhé."); }
  }

  async function submitWorkshop() {
    if (!student || !topicId) return;
    const topic = boot?.workshopTopics.find((t) => t.id === topicId);
    const before = (topic?.originalPrompt || "") + "\n\n— Vòng 1 (đã cải tiến) —\n" + round1;
    const r = await fetch("/api/workshop", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentId: student.id, topicId, topicTitle: topic?.title || "", before, after: round2, improvement, risk, rubricScore: rubric.filter(Boolean).length }) }).then((x) => x.json()).catch(() => null);
    if (r?.ok) { setWsMsg("Đã nộp bài workshop. Thầy sẽ xem bài của em ở trang quản trị."); setRound1(""); setRound2(""); setImprovement(""); setRisk(""); setRubric(rubric.map(() => false)); loadPlan(student.id); }
    else setWsMsg(r?.error || "Nộp bài chưa thành công, em thử lại nhé.");
  }

  if (err) return <main className="wrap"><div className="card"><p>{err}</p></div></main>;
  if (!boot) return <main className="wrap"><div className="card"><p>Đang tải bài học…</p></div></main>;

  const topic = boot.workshopTopics.find((t) => t.id === topicId);
  const avgPct = attempts.length ? Math.round(attempts.reduce((n, a) => n + a.score / Math.max(a.total, 1), 0) / attempts.length * 100) : null;
  const grouped = [10, 11, 12].map((g) => ({ grade: g, list: boot.students.filter((s) => gradeOf(s.className) === g) })).filter((x) => x.list.length > 0);
  const otherStudents = boot.students.filter((s) => ![10, 11, 12].includes(gradeOf(s.className)));

  return (
    <>
      <header className="topbar"><div className="topbar-in">
        <span className="brand">AI <b>or Behind</b></span>
        <span className="brand-year">2026–2027</span>
        <span className="school">THPT Nguyễn Sinh Sắc</span>
      </div></header>
      <div className="heroband"><div className="wrap2">
        <h1>Ôn luyện <span className="accent">AI or Behind</span></h1>
        <p>Gmetrix Generative AI Foundations — Vòng cấp cơ sở • Trường THPT Nguyễn Sinh Sắc, An Giang</p>
        <span className="band-chip">Mục tiêu: 700/1000 điểm — nhận chứng chỉ</span>
      </div></div>
      <main className="wrap">
        <div className="notice"><strong>Lưu ý quan trọng:</strong> 30 câu trong app là câu luyện tập bám sát 5 video tập huấn của BTC. Bộ <strong>179 câu chính thức</strong> nằm trong hệ thống Gmetrix, cần mã code do BTC cấp mới mở được — xem mục Lộ trình để biết cách tìm.</div>
        {boot.storageOk === false && (
          <div className="alert-err"><strong>Kho dữ liệu đang lỗi:</strong> {boot.storageError || "Kết quả làm bài có thể không lưu được."} Em vẫn học và làm bài bình thường, nhưng hãy báo thầy kiểm tra trang quản trị.</div>
        )}

        {!student ? (
          <div className="card">
            <h2>Em là học sinh nào?</h2>
            <p className="muted">Chọn đúng tên của em trong danh sách ({boot.totalStudents} em đã đăng ký). Kết quả làm bài sẽ lưu theo tên này để thầy theo dõi.</p>
            <label htmlFor="student">Họ tên — Lớp (xếp theo khối 10 → 11 → 12)</label>
            <select id="student" defaultValue="" onChange={(e) => { if (e.target.value) login(Number(e.target.value)); }}>
              <option value="" disabled>— Chọn tên của em —</option>
              {grouped.map((g) => (
                <optgroup key={g.grade} label={`Khối ${g.grade}`}>
                  {g.list.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.className}</option>)}
                </optgroup>
              ))}
              {otherStudents.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.className}</option>)}
            </select>
            <p className="muted">Chưa thấy tên mình? Báo thầy để thầy thêm tên em vào danh sách.</p>
          </div>
        ) : (
          <>
            <div className="hero">
              <div className="hero-row">
                <Ring pct={plan?.avgPct ?? avgPct ?? 0} />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <h2>Hôm nay của em, {student.name.split(" ").slice(-1)[0]} 👋</h2>
                  <p className="muted" style={{ margin: "4px 0 0" }}>
                    {student.name} ({student.className})
                    {plan?.hasDiagnostic
                      ? <> • Phần yếu nhất: <strong>{plan.weakestOd ? `${plan.weakestOd.odCode} (${plan.weakestOd.mastery}%)` : "đã vững hết"}</strong></>
                      : " • Em chưa làm lượt chẩn đoán — làm ngay để mở lộ trình riêng nhé!"}
                  </p>
                </div>
                <button className="btn ghost" style={{ minHeight: 44, padding: "8px 14px" }} onClick={() => { setStudentId(null); localStorage.removeItem("aob-student"); setPlan(null); }}>Đổi tên</button>
              </div>
              <div className="hero-stats">
                <div className="stat"><b>{plan?.avgPct ?? avgPct ?? "—"}{typeof (plan?.avgPct ?? avgPct) === "number" ? "%" : ""}</b><span>Điểm trung bình</span></div>
                <div className="stat"><b>{plan?.totalAttempts ?? attempts.length}</b><span>Lượt đã làm</span></div>
                <div className="stat"><b>{plan?.streak ?? 0} ngày</b><span>Học liên tiếp</span></div>
                <div className="stat"><b>{wrong.length}</b><span>Câu đang sai</span></div>
              </div>
              <div className="scorebands" aria-label="Thang điểm vòng cấp cơ sở">
                <div className="scoreband low"><b>Dưới 700 điểm</b>Cần trau dồi thêm</div>
                <div className="scoreband pass"><b>700–999 điểm</b>Đạt chứng chỉ điện tử</div>
                <div className="scoreband top"><b>1000 điểm</b>Điểm tuyệt đối</div>
              </div>
              {plan && plan.badges.some((b) => b.earned) && (
                <p style={{ margin: "12px 0 0" }}>
                  {plan.badges.map((b) => (
                    <span key={b.id} className={b.earned ? "badge earned" : "badge locked"} title={b.detail}>{b.earned ? "★ " : ""}{b.label}</span>
                  ))}
                </p>
              )}
            </div>

            {tab === "lotrinh" && (
              <div>
                <div className="card">
                  <h2>3 việc của hôm nay</h2>
                  <p className="muted">Lộ trình riêng của em — 3 việc mỗi ngày, theo phần em yếu nhất.</p>
                  {plan ? plan.today.map((t, i) => (
                    <div key={t.id} className={"task" + (t.done ? " done" : "")}>
                      <span className="task-no">{i + 1}</span><h3>{t.title}</h3>
                      <p className="muted">{t.detail}</p>
                      <div className="btnrow">
                        {t.done
                          ? <span className="badge earned">{t.doneLabel || "Đã xong"}</span>
                          : <button className="btn" style={{ minHeight: 48 }} onClick={() => doTask(t)}>{t.cta}</button>}
                      </div>
                    </div>
                  )) : <p className="muted">Đang soạn lộ trình riêng cho em…</p>}
                </div>

                <div className="card">
                  <h2>Bản đồ 250 câu — 5 đề thi thử (Test 1–5)</h2>
                  <p className="muted">{boot.strategy.sampleTestNote}</p>
                  {boot.strategy.sampleGroups.map((g) => (
                    <div key={g.rank} style={{ margin: "12px 0" }}>
                      <h3 style={{ margin: "6px 0" }}>Ưu tiên {g.rank} — {g.name} ({g.count}/250 câu, {g.pct}%)</h3>
                      <p className="shortline" style={{ margin: "4px 0" }}>{g.oneLine}</p>
                      <div className="masterybar"><div className={`d${g.rank === 1 ? 2 : g.rank === 2 ? 4 : g.rank === 3 ? 1 : g.rank === 4 ? 3 : 1}`} style={{ width: `${g.pct * 2}%` }} /></div>
                      <details className="more"><summary>Xem thêm về nhóm này</summary>
                        <p style={{ margin: "6px 0" }}><strong>Tương ứng {g.domains} (suy luận, chưa phải nhãn chính thức của BTC).</strong> {g.skills}</p>
                        <p className="muted" style={{ margin: "4px 0" }}>Dạng câu hay gặp: {g.forms}</p>
                        <p style={{ margin: "4px 0" }}>⚠ Bẫy mất điểm: {g.trap}</p>
                      </details>
                    </div>
                  ))}
                  <p className="muted">Học đúng thứ tự: prompt trước, đạo đức sau, rồi mới kiểm chứng + nền tảng + công cụ.</p>
                </div>

                <div className="card">
                  <h2>Luyện theo dạng câu đã gặp</h2>
                  <p className="muted">Bài do app soạn theo dạng câu trong đề thi thử — không phải đề chính thức.</p>
                  {boot.strategy.drills.map((d, i) => (
                    <div key={d.id} style={{ margin: "12px 0" }}>
                      <h3 style={{ margin: "4px 0" }}>{i + 1}. {d.title}</h3>
                      <p className="shortline" style={{ margin: "2px 0" }}>{d.goal}</p>
                      <details className="more"><summary>Xem cách luyện</summary>
                        <p className="muted" style={{ margin: "6px 0" }}>{d.group}</p>
                        <ol style={{ margin: "6px 0" }}>{d.steps.map((st, j) => <li key={j}>{st}</li>)}</ol>
                        <p style={{ margin: "6px 0" }}><strong>Ví dụ tự luyện:</strong> {d.example}</p>
                        <p className="good" style={{ margin: "6px 0" }}>Tự kiểm tra: {d.check}</p>
                      </details>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h2>Ôn theo từng đề — chọn đúng luồng</h2>
                  <p className="muted">3 đề tự luyện trong Phòng luyện IIG LMS, mỗi đề nặng một nhóm khác nhau.</p>
                  {boot.strategy.practiceTests.map((t) => (
                    <div key={t.id} style={{ margin: "12px 0" }}>
                      <h3 style={{ margin: "4px 0" }}>{t.name}</h3>
                      <p className="shortline" style={{ margin: "2px 0" }}>{t.short}</p>
                      <details className="more"><summary>Xem tỉ lệ chi tiết</summary>
                        <p style={{ margin: "6px 0" }}>{t.detail}</p>
                      </details>
                    </div>
                  ))}
                  <p className="muted">{boot.strategy.practiceTestsNote}</p>
                </div>

                <div className="card">
                  <h2>10 cặp dễ nhầm — 1 dòng mỗi cặp</h2>
                  <ol className="mini-list">
                    {boot.strategy.confusables.slice(0, 5).map((c) => <li key={c.pair}><strong>{c.pair}:</strong> {c.oneLine}</li>)}
                  </ol>
                  <details className="more"><summary>Xem thêm 5 cặp nữa</summary>
                    <ol className="mini-list" start={6}>
                      {boot.strategy.confusables.slice(5).map((c) => <li key={c.pair}><strong>{c.pair}:</strong> {c.oneLine}</li>)}
                    </ol>
                  </details>
                </div>

                <div className="card">
                  <h2>Dạng câu dễ mất điểm</h2>
                  <ol className="mini-list">
                    {boot.strategy.trapForms.map((f, i) => <li key={i}>{f}</li>)}
                  </ol>
                </div>

                <div className="card">
                  <h2>3 nơi học — mỗi nơi một việc</h2>
                  <p className="muted">Học đúng nơi, đúng việc — không học trùng. Mã chung IIG_VIETTEL chỉ có trong link đăng ký IIG LMS, không phải mã thi Gmetrix.</p>
                  {boot.strategy.places.map((p) => (
                    <div key={p.name} style={{ margin: "12px 0" }}>
                      <h3 style={{ margin: "6px 0" }}>{p.name}</h3>
                      <p className="shortline" style={{ margin: "2px 0" }}>{p.short}</p>
                      <details className="more"><summary>Xem thêm</summary>
                        <p style={{ margin: "6px 0" }}><strong>{p.role}.</strong> {p.doThis}</p>
                        <p className="muted" style={{ margin: "4px 0" }}>⚠ {p.dont}</p>
                      </details>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h2>Chiến lược 700 điểm — 5 giai đoạn theo thứ tự ưu tiên của đề thi thử</h2>
                  <p className="muted">Mục tiêu: 700/1000 điểm để nhận chứng chỉ. Bài thi chính thức 40–45 câu, 50 phút.</p>
                  {boot.strategy.phases.map((ph) => (
                    <div key={ph.step} style={{ margin: "12px 0" }}>
                      <h3 style={{ margin: "6px 0" }}>{ph.step} — {ph.title}</h3>
                      <p className="shortline" style={{ margin: "2px 0" }}>{ph.short}</p>
                      <details className="more"><summary>Xem thêm</summary>
                        <p style={{ margin: "6px 0" }}>{ph.goal}</p>
                        <p className="muted" style={{ margin: "4px 0" }}>Xong khi: {ph.doneWhen}</p>
                      </details>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h2>Sẵn sàng dùng mã Gmetrix chưa?</h2>
                  {plan && plan.hasDiagnostic && (plan.mockLastPct ?? 0) >= 70 && plan.stillWrongCount === 0 ? (
                    <p className="good"><strong>Em đã sẵn sàng!</strong> Đã chẩn đoán, đề thi thử tuần đạt {plan.mockLastPct}% và không còn câu sai nào. Làm theo checklist bên dưới rồi mới nhập mã Gmetrix.</p>
                  ) : (
                    <div>
                      <p><strong>Chưa — đừng vội dùng mã.</strong> Mã của em chỉ có 1 lượt, luyện chắc rồi hãy dùng:</p>
                      <ul>
                        {!plan?.hasDiagnostic && <li>Chưa làm lượt chẩn đoán 15 câu.</li>}
                        {plan?.hasDiagnostic && (plan.mockLastPct ?? 0) < 70 && <li>Đề thi thử tuần chưa đạt 70%{plan.mockLastPct !== null ? ` (mới ${plan.mockLastPct}%)` : " (chưa làm)"}.</li>}
                        {(plan?.stillWrongCount ?? 0) > 0 && <li>Còn {plan?.stillWrongCount} câu đang sai — ôn lại theo lịch 1–3–7 ngày cho tới khi sạch.</li>}
                      </ul>
                      <p className="muted">Làm xong 96 câu vòng cấp cơ sở + đề thi thử 1 (50 câu) trên IIG LMS trước khi dùng mã.</p>
                    </div>
                  )}
                </div>

                <div className="card">
                  <h2>Checklist trước khi dùng mã Gmetrix</h2>
                  <ul>{boot.strategy.gmetrixChecklist.slice(0, 4).map((c, i) => <li key={i}>{c}</li>)}</ul>
                  <details className="more"><summary>Xem thêm 3 lưu ý nữa</summary>
                    <ul>{boot.strategy.gmetrixChecklist.slice(4).map((c, i) => <li key={i}>{c}</li>)}</ul>
                  </details>
                </div>

                <div className="card">
                  <h2>Đề thi thử tuần</h2>
                  {plan?.mockEligible ? (
                    <>
                      <p className="muted">
                        {plan.mockDone
                          ? `Em đã làm đề thi thử tuần này${plan.mockLastPct !== null ? `, đạt ${plan.mockLastPct}%` : ""}. Tuần sau làm lại đề mới để kiểm tra tiến bộ.`
                          : "Đủ 30 câu, làm 1 lần/tuần để kiểm tra xem các OD đã sai trước đó đã đúng chưa."}
                      </p>
                      <div className="btnrow"><button className="btn green block" onClick={() => { setTab("tracnghiem"); startQuiz("mock"); }}>Làm đề thi thử tuần (30 câu)</button></div>
                    </>
                  ) : (
                    <p className="muted">Làm xong lượt chẩn đoán 15 câu thì đề thi thử tuần sẽ mở cho em.</p>
                  )}
                </div>

                {plan && (
                  <div className="card">
                    <h2>Mức vững từng Lĩnh vực</h2>
                    {plan.domainMastery.map((d) => (
                      <div key={d.domain}>
                        <p style={{ margin: "10px 0 4px" }}><span className={`badge d${d.domain}`}>{DOMAIN_NAME[d.domain]}</span>
                          {d.mastery === null ? "Chưa làm câu nào" : `${d.mastery}% đúng (${d.correct}/${d.correct + d.wrong} câu)`}</p>
                        <div className="masterybar"><div className={`d${d.domain}`} style={{ width: `${d.mastery ?? 0}%` }} /></div>
                      </div>
                    ))}
                    <p className="muted">Lĩnh vực 4 (đạo đức, pháp luật) không có câu trắc nghiệm — ôn qua bài học và workshop.</p>
                  </div>
                )}

                <details className="card">
                  <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 17 }}>Kế hoạch tự ôn 4 bước của BTC (xem chi tiết)</summary>
                  <p><strong>Bước 1 — Chẩn đoán:</strong> làm 1 lượt trắc nghiệm, ghi mã OD của câu sai. Chỉ ôn đúng OD đã sai.</p>
                  <p><strong>Bước 2 — Đọc bài học:</strong> mở đúng bài học tương ứng với mã OD sai.</p>
                  <p><strong>Bước 3 — Luyện trên IIG LMS:</strong> làm 96 câu vòng cấp cơ sở (đọc PDF giải thích 12 trang), rồi 1 đề thi thử trong 5 đề (50 câu). Lưu ý: chỉ mở PDF thôi hệ thống đã tính 17% — phải làm bài mới tính xong.</p>
                  <p><strong>Bước 4 — Thử trên Gmetrix:</strong> chỉ dùng mã khi đã sẵn sàng. Làm <strong>Training Mode</strong> trước (xem giải thích), rồi mới <strong>Testing Mode</strong> (50 phút). Mỗi lần bấm New test tốn 1 lượt.</p>
                </details>
                <div className="card"><h2>Các mốc thời gian</h2>
                  <p>Đăng ký dự thi: đến hết <strong>10/01/2027</strong></p>
                  <p>Thi vòng cấp cơ sở: đến hết <strong>21/01/2027</strong></p>
                  <p>Thi trên máy tính (Windows 10 trở lên), không thi bằng điện thoại. Mỗi mã code Gmetrix chỉ dùng 1 lần, 1 tài khoản chỉ đăng nhập 1 thiết bị/lần.</p>
                </div>
                <div className="card"><h2>6 nội dung BTC dặn có trong đề thi</h2>
                  <ol className="mini-list">
                    <li>Tự ôn 4 bước: chẩn đoán → đọc bài → luyện IIG LMS → thi Gmetrix.</li>
                    <li>Workshop prompt 2 vòng.</li>
                    <li>Thêm đầu vào: few-shot, thuật ngữ, mẫu, nguồn, lịch sử.</li>
                    <li>4 yếu tố: CONTENT – STYLE – PERSONA – CONTEXT.</li>
                    <li>Đáp án B: Transformer, Diffusion, GAN, VAE.</li>
                    <li>6 giới hạn của GenAI.</li>
                  </ol>
                  <div className="btnrow"><button className="btn" onClick={() => setTab("baihoc")}>Bắt đầu học Bài học</button></div>
                </div>
              </div>
            )}

            {tab === "baihoc" && (
              <div>
                {boot.lessons.map((l) => {
                  const dm = plan?.domainMastery.find((x) => x.domain === l.domain);
                  return (
                    <div className="card lesson" key={l.domain}>
                      <div className={`lesson-head d${l.domain}`} onClick={() => setLessonOpen(lessonOpen === l.domain ? null : l.domain)}>
                        <h2>{l.title} {lessonOpen === l.domain ? "▾" : "▸"}</h2>
                        <p>{l.subtitle}</p>
                        {dm && dm.mastery !== null && (
                          <>
                            <div className="masterybar" style={{ background: "rgba(255,255,255,.35)" }}><div className={`d${l.domain}`} style={{ width: `${dm.mastery}%`, background: "#fff" }} /></div>
                            <p style={{ margin: "6px 0 0", fontSize: 14 }}>Em đúng {dm.mastery}% ở Lĩnh vực này</p>
                          </>
                        )}
                        {dm && dm.mastery === null && <p style={{ margin: "6px 0 0", fontSize: 14 }}>Em chưa làm câu nào ở Lĩnh vực này</p>}
                      </div>
                      {lessonOpen === l.domain && (
                        <div className="lesson-body">
                          <p className="shortline" style={{ margin: "10px 0 4px" }}><strong>Tóm tắt:</strong> {l.short}</p>
                          {l.sections.map((s) => (
                            <details key={s.title} className="more"><summary>{s.title}</summary>
                              {s.body.map((p, i) => <p key={i}>{p}</p>)}
                            </details>
                          ))}
                          {boot.strategy.domainTips.filter((t) => t.domain === l.domain).map((t) => (
                            <div key={t.domain} style={{ background: "#f1f5f9", borderRadius: 10, padding: "10px 14px", margin: "12px 0" }}>
                              <h3 style={{ margin: "4px 0" }}>Mẹo làm bài — 1 dòng nhớ</h3>
                              <p className="shortline" style={{ margin: "4px 0" }}>{t.tips[0]}</p>
                              {t.tips.length > 1 && (
                                <details className="more"><summary>Xem thêm mẹo</summary>
                                  <ul style={{ margin: "6px 0" }}>{t.tips.slice(1).map((tip, i) => <li key={i}>{tip}</li>)}</ul>
                                </details>
                              )}
                            </div>
                          ))}
                          <div className="btnrow"><button className="btn" onClick={() => { setTab("tracnghiem"); startQuiz(`domain-${l.domain}`); }}>Làm bài Lĩnh vực {l.domain}</button></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "tracnghiem" && (
              <div>
                {quizQs.length === 0 || result ? (
                  <div className="card">
                    <h2>Trắc nghiệm — 30 câu luyện tập</h2>
                    <p className="muted">Mỗi câu có giải thích và mã OD. Làm xong bấm nộp để lưu kết quả cho thầy xem. Muốn luyện đúng dạng câu mới gặp trong đề thi thử (phân biệt shot, reverse prompting, self-consistency, nhận diện thiên lệch, kiểm chứng nguồn, phát hiện ảnh AI) thì xem mục “Luyện theo dạng câu đã gặp” ở tab Lộ trình.</p>
                    {saveErr && <p className="bad">{saveErr}</p>}
                    <label htmlFor="mode">Chế độ làm bài</label>
                    <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                      <option value="chan-doan">Chẩn đoán — 15 câu (mở lộ trình riêng)</option>
                      <option value="on-tap-yeu">Đề ngắn 5 câu — phần yếu nhất của em</option>
                      <option value="mock">Đề thi thử tuần — 30 câu</option>
                      <option value="all">Luyện đủ — 30 câu</option>
                      <option value="domain-1">Chỉ Lĩnh vực 1</option>
                      <option value="domain-2">Chỉ Lĩnh vực 2</option>
                      <option value="domain-3">Chỉ Lĩnh vực 3</option>
                      <option value="sai">Chỉ làm lại câu đã sai ({wrong.length} câu)</option>
                    </select>
                    <div className="btnrow"><button className="btn block" onClick={() => startQuiz()}>Bắt đầu làm bài</button></div>
                    {result && (
                      <div style={{ marginTop: 16 }}>
                        <p className="score">Kết quả: {result.score}/{result.total} câu đúng ({Math.round(result.score / Math.max(result.total, 1) * 100)}%)</p>
                        {result.wrong.length === 0 ? <p className="good">Xuất sắc! Em làm đúng hết.</p> : (
                          <div>
                            <h3>Câu em sai — ôn lại theo mã OD:</h3>
                            {result.wrong.map((w) => (
                              <div key={w.q} className="card" style={{ margin: "10px 0" }}>
                                <span className="badge">{w.odCode}</span><strong>{w.stem}</strong>
                                <p>Đáp án đúng: <strong>{LETTERS[w.correctIndex]}. {w.options[w.correctIndex]}</strong></p>
                                <p className="muted">{w.explanation}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="btnrow"><button className="btn secondary" onClick={() => { setQuizQs([]); setResult(null); }}>Làm lượt mới</button><button className="btn ghost" onClick={() => setTab("socausai")}>Xem Sổ câu sai</button></div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="card">
                    <p><span className={`badge d${quizQs[qi].domain}`}>{quizQs[qi].odCode}</span><span className="badge">Lĩnh vực {quizQs[qi].domain}</span> Câu {qi + 1}/{quizQs.length}</p>
                    <div className="qprogress"><div style={{ width: `${((qi + (chosen !== null ? 1 : 0)) / quizQs.length) * 100}%` }} /></div>
                    <p className="qtext">{quizQs[qi].stem}</p>
                    {quizQs[qi].options.map((o, i) => (
                      <button key={i} className={"opt" + (chosen === i ? " selected" : "")} disabled={chosen !== null} onClick={() => pick(i)}>
                        {LETTERS[i]}. {o}
                      </button>
                    ))}
                    {chosen !== null && (
                      <div>
                        <p className="muted">Đã ghi nhận đáp án của em. Đáp án đúng và giải thích sẽ hiện sau khi em nộp bài.</p>
                        <div className="btnrow" style={{ position: "sticky", bottom: 84 }}>
                          <button className="btn block" disabled={submitting} onClick={next}>{qi + 1 < quizQs.length ? "Câu tiếp theo" : submitting ? "Đang nộp…" : "Nộp bài"}</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {tab === "workshop" && (
              <div className="card">
                <h2>Workshop — Cải tiến prompt qua 2 vòng</h2>
                <p className="muted">Nộp prompt trước/sau, điểm cải thiện và 1 rủi ro — đúng yêu cầu nộp bài của BTC.</p>
                <label htmlFor="topic">Đề workshop</label>
                <select id="topic" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
                  {boot.workshopTopics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                </select>
                {topic && <><p><strong>Prompt gốc:</strong> “{topic.originalPrompt}”</p><p className="muted">{topic.hint}</p></>}
                <label htmlFor="r1">Vòng 1 — Prompt sau khi bổ sung người đọc, cấu trúc, độ dài</label>
                <textarea id="r1" value={round1} onChange={(e) => setRound1(e.target.value)} placeholder="Viết lại prompt, bổ sung người đọc là ai, gồm những phần nào, dài bao nhiêu…" />
                <label htmlFor="r2">Vòng 2 — Prompt sau khi thêm dữ liệu đã kiểm chứng</label>
                <textarea id="r2" value={round2} onChange={(e) => setRound2(e.target.value)} placeholder="Bổ sung số liệu đã kiểm chứng từ nguồn đáng tin cậy…" />
                <label htmlFor="imp">Điểm cải thiện so với prompt gốc</label>
                <textarea id="imp" value={improvement} onChange={(e) => setImprovement(e.target.value)} />
                <label htmlFor="risk">1 rủi ro còn tồn tại của bản sau cải tiến</label>
                <textarea id="risk" value={risk} onChange={(e) => setRisk(e.target.value)} placeholder="Ví dụ: số liệu có thể lỗi thời, AI có thể bịa thêm chi tiết…" />
                <h3>Tự chấm theo rubric (tick vào ô em đạt được)</h3>
                {boot.rubric.map((r, i) => (
                  <label key={i} style={{ fontWeight: 400, display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <input type="checkbox" checked={rubric[i] || false} onChange={(e) => setRubric(rubric.map((v, j) => (j === i ? e.target.checked : v)))} style={{ minHeight: 24, width: 24, marginTop: 2 }} />
                    <span>{r}</span>
                  </label>
                ))}
                <p>Tự chấm: <strong>{rubric.filter(Boolean).length}/{boot.rubric.length}</strong> tiêu chí</p>
                <div className="btnrow"><button className="btn block" disabled={!round1.trim() || !round2.trim()} onClick={submitWorkshop}>Nộp bài workshop</button></div>
                {wsMsg && <p className="good">{wsMsg}</p>}
              </div>
            )}

            {tab === "socausai" && (
              <div>
                <div className="card"><h2>Sổ câu sai của em</h2>
                  {wrong.length === 0 ? <p className="good">Em chưa có câu sai nào. Làm một lượt chẩn đoán để biết mình yếu OD nào nhé!</p> : (
                    <div>
                      <p className="muted">Em đang sai {wrong.length} câu. Câu sai sẽ tự hẹn ôn lại sau 1–3–7 ngày — ôn đúng hạn thì câu đó mới chuyển xanh.</p>
                      {wrong.map((w) => {
                        const due = plan?.dueWrong.find((d) => d.q === w.q);
                        return (
                          <div key={w.q} className="card" style={{ margin: "10px 0" }}>
                            <span className="badge">{w.odCode}</span><span className="pill">Sai {w.count} lần</span>
                            {due && <span className="pill" style={{ background: due.dueNow ? "#fee2e2" : "#fef3c7" }}>{due.dueLabel}</span>}
                            <p><strong>{w.stem}</strong></p>
                            <p>Đáp án đúng: <strong>{LETTERS[w.correctIndex]}. {w.options[w.correctIndex]}</strong></p>
                            <p className="muted">{w.explanation}</p>
                          </div>
                        );
                      })}
                      <div className="btnrow">
                        <button className="btn" onClick={() => { setMode("sai"); setTab("tracnghiem"); }}>Làm lại các câu đã sai</button>
                        <button className="btn secondary" onClick={() => {
                          const text = wrong.map((w) => `[${w.odCode}] ${w.stem}\nĐáp án đúng: ${LETTERS[w.correctIndex]}. ${w.options[w.correctIndex]}\nGiải thích: ${w.explanation}`).join("\n\n");
                          const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
                          const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "so-cau-sai.txt"; a.click();
                        }}>Tải sổ câu sai (.txt)</button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="card"><h2>Lịch sử làm bài</h2>
                  {attempts.length === 0 ? <p className="muted">Chưa có lượt làm bài nào.</p> : attempts.map((a) => <p key={a.id}>{new Date(a.createdAt).toLocaleString("vi-VN")} — {a.score}/{a.total} ({Math.round(a.score / Math.max(a.total, 1) * 100)}%)</p>)}
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <footer className="sitefoot"><div className="foot-in">
        <p className="foot-brand">AI <b>or Behind</b> 2026–2027</p>
        <p>Cuộc thi AI trường học chuẩn quốc tế dành cho học sinh THPT đầu tiên tại Việt Nam — do Viettel và IIG Việt Nam phối hợp tổ chức.</p>
        <p>Ứng dụng luyện tập này của Trường THPT Nguyễn Sinh Sắc, An Giang — không phải trang chính thức của Ban Tổ chức.</p>
        <div className="foot-links">
          <a href="https://aiorbehind.vn/" target="_blank" rel="noreferrer">Trang chủ BTC — aiorbehind.vn</a>
          <a href="https://aiorbehind-onluyen.iigvn.com/" target="_blank" rel="noreferrer">Học trên IIG LMS</a>
          <a href="https://gmetrix.net/" target="_blank" rel="noreferrer">Thi trên Gmetrix</a>
        </div>
      </div></footer>
      <nav className="tabbar" aria-label="Điều hướng chính">
        {(["lotrinh", "baihoc", "tracnghiem", "workshop", "socausai"] as Tab[]).map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => { setTab(t); if (!student) setTab("lotrinh"); }}>
            <span className="ico">{TAB_ICON[t]}</span>{TAB_LABEL[t]}
          </button>
        ))}
      </nav>
    </>
  );
}
