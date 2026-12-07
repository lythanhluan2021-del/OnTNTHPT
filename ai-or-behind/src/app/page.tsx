"use client";
import { useEffect, useMemo, useState } from "react";

interface Student { id: number; name: string; className: string; }
interface Q { id: number; domain: number; odCode: string; stem: string; options: string[]; }
interface Lesson { domain: number; title: string; subtitle: string; sections: { title: string; body: string[] }[]; }
interface Topic { id: string; title: string; originalPrompt: string; hint: string; }
interface WrongItem { q: number; odCode: string; stem: string; correctIndex: number; options: string[]; explanation: string; count: number; }
interface AttemptRow { id: number; mode: string; score: number; total: number; createdAt: string; }
interface Boot { students: Student[]; questions: Q[]; lessons: Lesson[]; workshopTopics: Topic[]; rubric: string[]; driveFolderUrl: string; totalStudents: number; }

type Tab = "lotrinh" | "baihoc" | "tracnghiem" | "workshop" | "socausai";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export default function Home() {
  const [boot, setBoot] = useState<Boot | null>(null);
  const [err, setErr] = useState("");
  const [studentId, setStudentId] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("lotrinh");
  const [lessonOpen, setLessonOpen] = useState<number | null>(1);

  // Quiz state
  const [mode, setMode] = useState("chan-doan");
  const [quizQs, setQuizQs] = useState<Q[]>([]);
  const [qi, setQi] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ q: number; chosen: number }[]>([]);
  const [result, setResult] = useState<{ score: number; total: number; wrong: WrongItem[] } | null>(null);
  const [submitting, setSubmitting] = useState(false);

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
  useEffect(() => { if (studentId) loadWrong(studentId); }, [studentId]);

  function login(id: number) { setStudentId(id); localStorage.setItem("aob-student", String(id)); }

  function startQuiz() {
    if (!boot) return;
    let pool = [...boot.questions];
    if (mode === "chan-doan") pool = pool.slice(0, 15);
    else if (mode.startsWith("domain-")) pool = pool.filter((q) => q.domain === Number(mode.split("-")[1]));
    else if (mode === "sai") {
      const wrongIds = new Set(wrong.map((w) => w.q));
      pool = pool.filter((q) => wrongIds.has(q.id));
      if (pool.length === 0) { alert("Em chưa có câu sai nào. Làm một lượt chẩn đoán trước nhé!"); return; }
    }
    // Xáo trộn thứ tự câu (đáp án trong câu không đổi nên key vẫn đúng)
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    setQuizQs(pool); setQi(0); setChosen(null); setAnswers([]); setResult(null);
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
    if (r && typeof r.score === "number") { setResult(r); loadWrong(studentId); }
    else alert("Nộp bài chưa thành công, em bấm lại nút Nộp bài nhé.");
  }

  async function submitWorkshop() {
    if (!student || !topicId) return;
    const topic = boot?.workshopTopics.find((t) => t.id === topicId);
    const before = (topic?.originalPrompt || "") + "\n\n— Vòng 1 (đã cải tiến) —\n" + round1;
    const r = await fetch("/api/workshop", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentId: student.id, topicId, topicTitle: topic?.title || "", before, after: round2, improvement, risk, rubricScore: rubric.filter(Boolean).length }) }).then((x) => x.json()).catch(() => null);
    if (r?.ok) { setWsMsg("Đã nộp bài workshop. Thầy sẽ xem bài của em ở trang quản trị."); setRound1(""); setRound2(""); setImprovement(""); setRisk(""); setRubric(rubric.map(() => false)); }
    else setWsMsg("Nộp bài chưa thành công, em thử lại nhé.");
  }

  if (err) return <main className="wrap"><div className="card"><p>{err}</p></div></main>;
  if (!boot) return <main className="wrap"><div className="card"><p>Đang tải bài học…</p></div></main>;

  const topic = boot.workshopTopics.find((t) => t.id === topicId);
  const avgPct = attempts.length ? Math.round(attempts.reduce((n, a) => n + a.score / Math.max(a.total, 1), 0) / attempts.length * 100) : null;

  return (
    <>
      <header className="top"><div className="wrap2">
        <h1>Ôn luyện AI or Behind</h1>
        <p>Gmetrix Generative AI Foundations — Vòng cấp cơ sở • THPT Nguyễn Sinh Sắc, An Giang</p>
      </div></header>
      <main className="wrap">
        <div className="notice"><strong>Lưu ý quan trọng:</strong> 30 câu trong app là câu luyện tập bám sát 5 video tập huấn của BTC. Bộ <strong>179 câu chính thức</strong> nằm trong hệ thống Gmetrix, cần mã code do BTC cấp mới mở được — xem mục Lộ trình để biết cách tìm.</div>

        {!student ? (
          <div className="card">
            <h2>Em là học sinh nào?</h2>
            <p className="muted">Chọn đúng tên của em trong danh sách ({boot.totalStudents} em đã đăng ký). Kết quả làm bài sẽ lưu theo tên này để thầy theo dõi.</p>
            <label htmlFor="student">Họ tên — Lớp</label>
            <select id="student" defaultValue="" onChange={(e) => { if (e.target.value) login(Number(e.target.value)); }}>
              <option value="" disabled>— Chọn tên của em —</option>
              {boot.students.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.className}</option>)}
            </select>
            <p className="muted">Chưa thấy tên mình? Báo thầy để thầy thêm tên em vào danh sách.</p>
          </div>
        ) : (
          <>
            <div className="card">
              <p style={{ margin: 0 }}>Xin chào, <strong>{student.name} ({student.className})</strong> <button className="btn ghost" style={{ minHeight: 40, padding: "6px 12px", marginLeft: 8 }} onClick={() => { setStudentId(null); localStorage.removeItem("aob-student"); }}>Đổi tên</button></p>
              {avgPct !== null && <p className="muted" style={{ margin: "8px 0 0" }}>Điểm trung bình của em: <strong>{avgPct}%</strong> • Đã làm {attempts.length} lượt • Câu đang sai: {wrong.length}</p>}
            </div>

            {tab === "lotrinh" && (
              <div>
                <div className="card"><h2>Kế hoạch tự ôn 4 bước của BTC</h2>
                  <p><strong>Bước 1 — Làm lượt chẩn đoán, ghi mã OD sai:</strong> làm 1 lượt trắc nghiệm ở tab Trắc nghiệm, ghi lại mã OD (ví dụ 1.1, 3.1) của từng câu sai. Chỉ ôn đúng OD đã sai, không học lan man.</p>
                  <p><strong>Bước 2 — Đọc bài học phù hợp:</strong> mở đúng bài học tương ứng với mã OD sai trong tab Bài học.</p>
                  <p><strong>Bước 3 — Luyện bộ 179 câu trên Gmetrix:</strong> đăng nhập gmetrix.net, mở Generative AI Foundations → Practice Exams, làm ở <strong>Training Mode</strong> để xem giải thích đáp án sau từng câu. Chỉ chuyển sang <strong>Testing Mode</strong> (50 phút, mô phỏng thi thật, không xem đáp án) khi đã luyện xong.</p>
                  <p><strong>Bước 4 — Thử lại trên Gmetrix:</strong> làm lại bài thi thử, kiểm tra xem các OD đã sai trước đó đã đúng chưa. Còn sai thì quay lại Bước 1.</p>
                </div>
                <div className="card"><h2>Các mốc thời gian</h2>
                  <p>Đăng ký dự thi: đến hết <strong>10/01/2027</strong></p>
                  <p>Thi vòng cấp cơ sở: đến hết <strong>21/01/2027</strong></p>
                  <p>Thi trên máy tính (Windows 10 trở lên), không thi bằng điện thoại. Mỗi mã code Gmetrix chỉ dùng 1 lần, 1 tài khoản chỉ đăng nhập 1 thiết bị/lần.</p>
                </div>
                <div className="card"><h2>6 nội dung BTC dặn có trong đề thi</h2>
                  <p>1. Kế hoạch tự ôn 4 bước (ở trên). 2. Workshop cải tiến prompt qua 2 vòng. 3. Thêm đầu vào cho prompt (few-shot, bảng thuật ngữ, mẫu tài liệu, nguồn tham chiếu, lịch sử hội thoại). 4. Bốn yếu tố CONTENT – STYLE – PERSONA – CONTEXT. 5. Câu kiểm tra Domain 1: Transformer, diffusion, GAN, VAE là bốn nhóm mô hình trong đề cương (đáp án B). 6. Sáu giới hạn của GenAI.</p>
                  <div className="btnrow"><button className="btn" onClick={() => setTab("baihoc")}>Bắt đầu học Bài học</button></div>
                </div>
              </div>
            )}

            {tab === "baihoc" && (
              <div>
                {boot.lessons.map((l) => (
                  <div className="card" key={l.domain}>
                    <h2 onClick={() => setLessonOpen(lessonOpen === l.domain ? null : l.domain)} style={{ cursor: "pointer" }}>{l.title} {lessonOpen === l.domain ? "▾" : "▸"}</h2>
                    <p className="muted">{l.subtitle}</p>
                    {lessonOpen === l.domain && l.sections.map((s) => (
                      <div key={s.title}><h3>{s.title}</h3>{s.body.map((p, i) => <p key={i}>{p}</p>)}</div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {tab === "tracnghiem" && (
              <div>
                {quizQs.length === 0 || result ? (
                  <div className="card">
                    <h2>Trắc nghiệm — 30 câu luyện tập</h2>
                    <p className="muted">Mỗi câu có giải thích và mã OD. Làm xong bấm nộp để lưu kết quả cho thầy xem.</p>
                    <label htmlFor="mode">Chế độ làm bài</label>
                    <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                      <option value="chan-doan">Chẩn đoán — 15 câu</option>
                      <option value="all">Luyện đủ — 30 câu</option>
                      <option value="domain-1">Chỉ Lĩnh vực 1</option>
                      <option value="domain-2">Chỉ Lĩnh vực 2</option>
                      <option value="domain-3">Chỉ Lĩnh vực 3</option>
                      <option value="sai">Chỉ làm lại câu đã sai ({wrong.length} câu)</option>
                    </select>
                    <div className="btnrow"><button className="btn block" onClick={startQuiz}>Bắt đầu làm bài</button></div>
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
                    <p><span className="badge">{quizQs[qi].odCode}</span><span className="badge">Lĩnh vực {quizQs[qi].domain}</span> Câu {qi + 1}/{quizQs.length}</p>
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
                      <p className="muted">Em đang sai {wrong.length} câu. Ôn lại đúng bài theo mã OD rồi làm lại ở chế độ “Chỉ làm lại câu đã sai”.</p>
                      {wrong.map((w) => (
                        <div key={w.q} className="card" style={{ margin: "10px 0" }}>
                          <span className="badge">{w.odCode}</span><span className="pill">Sai {w.count} lần</span>
                          <p><strong>{w.stem}</strong></p>
                          <p>Đáp án đúng: <strong>{LETTERS[w.correctIndex]}. {w.options[w.correctIndex]}</strong></p>
                          <p className="muted">{w.explanation}</p>
                        </div>
                      ))}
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
      <nav className="tabbar" aria-label="Điều hướng chính">
        {(["lotrinh", "baihoc", "tracnghiem", "workshop", "socausai"] as Tab[]).map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => { setTab(t); if (!student) setTab("lotrinh"); }}>
            {t === "lotrinh" ? "Lộ trình" : t === "baihoc" ? "Bài học" : t === "tracnghiem" ? "Trắc nghiệm" : t === "workshop" ? "Workshop" : "Sổ câu sai"}
          </button>
        ))}
      </nav>
    </>
  );
}
