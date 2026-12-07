"use client";
import { useState } from "react";

interface Row { id: number; name: string; className: string; attempts: number; avgPct: number | null; weakestOd: string; lastAt: string; masteredOd: number; streak: number; stillWrong: number; hasDiagnostic: boolean; }
interface Dash { students: Row[]; weakestClass: [string, number][]; totalAttempts: number; totalWorkshops: number; storageKind: string; storageBackend: string; storageOk: boolean; storageError: string; isDefaultPin: boolean; driveFolderUrl: string; questionCount: number; domainWeak: { domain: number; correct: number; wrong: number; mastery: number | null }[]; notStarted: string[]; recent: { id: number; studentId: number; mode: string; score: number; total: number; createdAt: string }[]; workshops: { id: number; studentId: number; topicTitle: string; rubricScore: number; createdAt: string }[]; }
interface Q { id: number; domain: number; odCode: string; stem: string; options: string[]; correctIndex: number; explanation: string; isActive?: boolean; }

export default function Admin() {
  const [pin, setPin] = useState("");
  const [authed, setAuthed] = useState(false);
  const [dash, setDash] = useState<Dash | null>(null);
  const [questions, setQuestions] = useState<Q[]>([]);
  const [msg, setMsg] = useState("");
  const [newPin, setNewPin] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [bulk, setBulk] = useState("");
  const [qForm, setQForm] = useState({ domain: 1, odCode: "", stem: "", options: ["", "", "", ""], correctIndex: 0, explanation: "" });

  async function call(action: string, extra: Record<string, unknown> = {}) {
    const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, pin, ...extra }) }).then((x) => x.json()).catch(() => null);
    return r;
  }
  async function refresh() {
    const d = await fetch(`/api/admin?action=dashboard&pin=${encodeURIComponent(pin)}`).then((x) => x.json()).catch(() => null);
    if (d?.students) setDash(d);
    const q = await fetch(`/api/admin?action=questions&pin=${encodeURIComponent(pin)}`).then((x) => x.json()).catch(() => null);
    if (q?.questions) setQuestions(q.questions);
  }
  async function login() {
    const r = await call("verify");
    if (r?.ok) { setAuthed(true); setMsg(""); refresh(); }
    else setMsg("Sai mã PIN. Mã mặc định lần đầu là 123456 — thầy đổi ngay sau khi vào.");
  }
  async function changePin() {
    const r = await call("setPin", { newPin });
    if (r?.ok) { setMsg("Đã đổi mã PIN mới. Ghi nhớ mã này, lần sau đăng nhập dùng mã mới."); setNewPin(""); refresh(); }
    else setMsg(r?.error || "Đổi mã PIN chưa thành công.");
  }
  async function addStudent() {
    const r = await call("addStudent", { name: studentName, className: studentClass });
    if (r?.ok) { setMsg(`Đã thêm ${studentName}. Tổng: ${r.total} em.`); setStudentName(""); setStudentClass(""); refresh(); }
    else setMsg(r?.error || "Thêm chưa thành công.");
  }
  async function importStudents() {
    const r = await call("importStudents", { text: bulk });
    if (r?.ok) { setMsg(`Đã thêm ${r.added} em mới. Tổng: ${r.total} em.`); setBulk(""); refresh(); }
    else setMsg(r?.error || "Nhập chưa thành công.");
  }
  async function addQuestion() {
    const opts = qForm.options.map((o) => o.trim());
    if (!qForm.stem.trim() || opts.some((o) => !o)) { setMsg("Câu hỏi cần đủ đề bài và 4 phương án."); return; }
    const r = await call("createQuestion", { question: { ...qForm, options: opts } });
    if (r?.ok) { setMsg(`Đã thêm câu hỏi. Tổng: ${r.total} câu.`); setQForm({ domain: 1, odCode: "", stem: "", options: ["", "", "", ""], correctIndex: 0, explanation: "" }); refresh(); }
    else setMsg(r?.error || "Thêm câu hỏi chưa thành công.");
  }

  return (
    <>
      <header className="top"><div className="wrap2"><h1>Trang quản trị — Ôn luyện AI or Behind</h1><p>Chỉ giáo viên phụ trách được vào trang này.</p></div></header>
      <main className="wrap">
        {!authed ? (
          <div className="card">
            <h2>Đăng nhập quản trị</h2>
            <p className="muted">Nhập mã PIN quản trị. Lần đầu dùng mã mặc định <strong>123456</strong>, thầy đổi ngay sau khi vào.</p>
            <label htmlFor="pin">Mã PIN</label>
            <input id="pin" type="password" value={pin} onChange={(e) => setPin(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") login(); }} placeholder="Nhập mã PIN" />
            <div className="btnrow"><button className="btn block" onClick={login}>Mở trang quản trị</button></div>
            {msg && <p className="bad">{msg}</p>}
            <p><a href="/">← Về trang học của học sinh</a></p>
          </div>
        ) : dash ? (
          <div>
            <div className="notice">
              <strong>Kho lưu trữ đang dùng: {dash.storageKind === "apps-script" ? "Google Apps Script (Drive + Sheets) — miễn phí, bền vững, thầy xem được trên Sheet" : dash.storageKind === "redis" ? `Redis (${dash.storageBackend}) — bền vững, dùng chung mọi lần deploy` : "File tạm trên máy chủ — thầy nhớ xuất dữ liệu ra file rồi tải lên thư mục Google Drive để sao lưu"}</strong>
              {dash.storageOk === false && <p className="bad" style={{ margin: "8px 0 0" }}>Cảnh báo: {dash.storageError || "Kho dữ liệu không ghi được — kết quả làm bài có thể bị mất."} {dash.storageKind === "apps-script" ? "Thầy kiểm tra lại APPS_SCRIPT_URL / APPS_SCRIPT_SECRET trên Vercel và Deploy lại Web App (xem apps-script/HUONG-DAN.md)." : "Thầy làm theo hướng dẫn trong apps-script/HUONG-DAN.md để chuyển sang lưu bằng Google Apps Script miễn phí."}</p>}
            </div>
            <div className="card"><h2>Bản đồ cả lớp</h2>
              <p className="muted">Lĩnh vực nào cả lớp yếu nhất — thầy dạy lại phần đó trước. Lĩnh vực 4 không có câu trắc nghiệm nên không có số liệu ở đây.</p>
              {dash.domainWeak.map((d) => (
                <div key={d.domain} className="mapbar">
                  <span className="lbl">Lĩnh vực {d.domain}</span>
                  <span className="track"><div className={`d${d.domain}`} style={{ width: `${d.mastery ?? 0}%`, background: ["", "#2563eb", "#059669", "#d97706"][d.domain] }} /></span>
                  <span className="val">{d.mastery === null ? "—" : `${d.mastery}%`}</span>
                </div>
              ))}
              <p className="muted">Chưa bắt đầu học ({dash.notStarted.length} em): {dash.notStarted.length ? dash.notStarted.join(", ") : "không có — cả lớp đã làm bài."}</p>
            </div>
            {dash.isDefaultPin && (
              <div className="card"><h2>Đổi mã PIN ngay</h2><p className="muted">Thầy đang dùng mã PIN mặc định 123456. Đổi sang mã riêng để học sinh không vào được trang này.</p>
                <label htmlFor="newpin">Mã PIN mới (ít nhất 4 ký tự)</label>
                <input id="newpin" type="password" value={newPin} onChange={(e) => setNewPin(e.target.value)} />
                <div className="btnrow"><button className="btn" onClick={changePin}>Đổi mã PIN</button></div>
              </div>
            )}
            <div className="card"><h2>Tiến độ lớp ({dash.students.length} em)</h2>
              <p className="muted">Tổng lượt làm bài: {dash.totalAttempts} • Bài workshop đã nộp: {dash.totalWorkshops} • Câu hỏi đang có: {dash.questionCount}</p>
              <p className="muted">Mã OD cả lớp sai nhiều nhất: {dash.weakestClass.map(([od, n]) => `${od} (${n} lần)`).join(", ") || "chưa có dữ liệu"}</p>
              <div style={{ overflowX: "auto" }}><table><thead><tr><th>Học sinh</th><th>Lớp</th><th>Lượt làm</th><th>Điểm TB</th><th>OD yếu nhất</th><th>OD đã vững</th><th>Câu đang sai</th><th>Chuỗi ngày</th><th>Chẩn đoán</th><th>Làm gần nhất</th></tr></thead>
                <tbody>{dash.students.map((s) => <tr key={s.id}><td>{s.name}</td><td>{s.className}</td><td>{s.attempts}</td><td>{s.avgPct === null ? "—" : s.avgPct + "%"}</td><td>{s.weakestOd || "—"}</td><td>{s.masteredOd}</td><td>{s.stillWrong}</td><td>{s.streak} ngày</td><td>{s.hasDiagnostic ? "Đã làm" : "Chưa"}</td><td>{s.lastAt ? new Date(s.lastAt).toLocaleString("vi-VN") : "—"}</td></tr>)}</tbody></table></div>
            </div>
            <div className="card"><h2>Thêm học sinh</h2>
              <label htmlFor="sname">Họ tên</label><input id="sname" type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
              <label htmlFor="sclass">Lớp</label><input id="sclass" type="text" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} placeholder="Ví dụ: 12A5" />
              <div className="btnrow"><button className="btn" onClick={addStudent}>Thêm 1 em</button></div>
              <label htmlFor="bulk">Hoặc dán cả danh sách (mỗi dòng một em: Họ tên - Lớp)</label>
              <textarea id="bulk" value={bulk} onChange={(e) => setBulk(e.target.value)} placeholder={"Nguyễn Văn A - 12A1\nTrần Thị B - 12A5"} />
              <div className="btnrow"><button className="btn secondary" onClick={importStudents}>Nhập danh sách</button></div>
              <p className="muted">Còn thiếu 5 em nữa mới đủ 28 — khi có em mới đăng ký qua Form, thầy dán tên em đó vào đây là xong.</p>
            </div>
            <div className="card"><h2>Ngân hàng câu hỏi ({questions.length} câu)</h2>
              {questions.map((q) => (
                <div key={q.id} className="card" style={{ margin: "10px 0" }}>
                  <span className="badge">{q.odCode}</span><span className="badge">Lĩnh vực {q.domain}</span>{q.isActive === false && <span className="pill">Đang tắt</span>}
                  <p><strong>{q.stem}</strong></p>
                  <p className="muted">Đáp án đúng: {["A", "B", "C", "D"][q.correctIndex]}. {q.options[q.correctIndex]} — {q.explanation}</p>
                  <div className="btnrow">
                    <button className="btn ghost" style={{ minHeight: 44 }} onClick={async () => { await call("toggleQuestion", { questionId: q.id }); refresh(); }}>{q.isActive === false ? "Bật lại" : "Tắt câu này"}</button>
                    <button className="btn ghost" style={{ minHeight: 44 }} onClick={async () => { if (confirm("Xóa hẳn câu hỏi này?")) { await call("deleteQuestion", { questionId: q.id }); refresh(); } }}>Xóa</button>
                  </div>
                </div>
              ))}
              <h3>Thêm câu hỏi mới</h3>
              <label htmlFor="qd">Lĩnh vực</label>
              <select id="qd" value={qForm.domain} onChange={(e) => setQForm({ ...qForm, domain: Number(e.target.value) })}><option value={1}>Lĩnh vực 1</option><option value={2}>Lĩnh vực 2</option><option value={3}>Lĩnh vực 3</option></select>
              <label htmlFor="qod">Mã OD (ví dụ OD 1.1)</label><input id="qod" type="text" value={qForm.odCode} onChange={(e) => setQForm({ ...qForm, odCode: e.target.value })} />
              <label htmlFor="qstem">Đề bài</label><textarea id="qstem" value={qForm.stem} onChange={(e) => setQForm({ ...qForm, stem: e.target.value })} />
              {qForm.options.map((o, i) => (
                <div key={i}><label>Phương án {["A", "B", "C", "D"][i]}</label><input type="text" value={o} onChange={(e) => setQForm({ ...qForm, options: qForm.options.map((x, j) => (j === i ? e.target.value : x)) })} /></div>
              ))}
              <label htmlFor="qcorrect">Đáp án đúng</label>
              <select id="qcorrect" value={qForm.correctIndex} onChange={(e) => setQForm({ ...qForm, correctIndex: Number(e.target.value) })}>{["A", "B", "C", "D"].map((l, i) => <option key={l} value={i}>{l}</option>)}</select>
              <label htmlFor="qexp">Giải thích đáp án</label><textarea id="qexp" value={qForm.explanation} onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })} />
              <div className="btnrow"><button className="btn" onClick={addQuestion}>Thêm câu hỏi</button></div>
              <p className="muted">Nhập hàng loạt từ file JSON: dùng nút xuất dữ liệu để xem định dạng mẫu, rồi gửi file cho thầy — thầy có thể nhờ Muse nhập giúp.</p>
            </div>
            <div className="card"><h2>Drive &amp; Sao lưu</h2>
              <p>Thư mục Google Drive lưu cơ sở dữ liệu: <a href={dash.driveFolderUrl} target="_blank" rel="noreferrer">Mở thư mục Drive</a></p>
              <p className="muted">{dash.storageKind === "apps-script" ? "App đang tự lưu trực tiếp lên Drive (file aiorbehind_db.json) và ghi thêm từng lượt làm bài vào Google Sheet \"Ket qua AI or Behind\" trong thời gian thực — thầy mở thư mục Drive là thấy. Nút xuất bên dưới chỉ để sao lưu thêm." : "App chưa nối Google Apps Script nên không tự ghi vào Drive. Thầy bấm xuất file bên dưới rồi tải file lên thư mục Drive đó để sao lưu, hoặc làm theo apps-script/HUONG-DAN.md để app tự lưu."} Khi cập nhật câu hỏi: sửa file câu hỏi trên Drive rồi nhập lại vào trang quản trị.</p>
              <div className="btnrow">
                <a className="btn" href={`/api/admin?action=export&format=json&pin=${encodeURIComponent(pin)}`}>Xuất toàn bộ dữ liệu (JSON)</a>
                <a className="btn secondary" href={`/api/admin?action=export&format=csv&pin=${encodeURIComponent(pin)}`}>Xuất kết quả (CSV)</a>
              </div>
            </div>
            {msg && <p className="good">{msg}</p>}
            <p><a href="/">← Về trang học của học sinh</a></p>
          </div>
        ) : <div className="card"><p>Đang tải dữ liệu…</p></div>}
      </main>
    </>
  );
}
