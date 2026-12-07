/**
 * Backend Google Apps Script cho app ôn luyện AI or Behind.
 *
 * File này thầy copy toàn bộ rồi dán vào script.google.com (xem
 * HUONG-DAN.md cùng thư mục). Script chạy bằng tài khoản Google của thầy
 * nên tự có quyền ghi Drive/Sheet của thầy — không cần Service Account,
 * không cần khóa, không tốn phí Vercel.
 *
 * Chỉ lưu: họ tên + lớp + kết quả học tập (ngày, loại bài, điểm, OD yếu,
 * số câu sai). Không CCCD, ngày sinh, SĐT, email, mã Gmetrix.
 */

// ===== Thầy sửa 3 dòng này trước khi Deploy =====
var FOLDER_ID = "11unxIKklGWSGbIGd8uGF31LM2f3dfL5Q"; // Thư mục Drive AI or Behind
var DB_FILE_NAME = "aiorbehind_db.json";
var SECRET = "DOI-MAT-KHAU-NAY"; // Đặt 1 chuỗi bí mật bất kỳ, rồi đặt đúng chuỗi đó vào biến APPS_SCRIPT_SECRET trên Vercel
// SHEET_ID: để trống thì script tự tạo Sheet "Ket qua AI or Behind" trong
// thư mục trên. Nếu thầy đã có Sheet sẵn thì dán ID của Sheet đó vào đây.
var SHEET_ID = "";
var SHEET_NAME = "Ket qua AI or Behind";
// ================================================

var HEADER = ["Ngay", "Ho ten", "Lop", "Loai bai", "Diem", "Tong", "%", "OD yeu / Ghi chu"];

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkSecret(body) {
  return body && body.secret === SECRET;
}

function getFolder() {
  return DriveApp.getFolderById(FOLDER_ID);
}

function getDbFile(folder) {
  var files = folder.getFilesByName(DB_FILE_NAME);
  return files.hasNext() ? files.next() : null;
}

function getSheet() {
  var ss;
  if (SHEET_ID) {
    ss = SpreadsheetApp.openById(SHEET_ID);
  } else {
    var folder = getFolder();
    var files = folder.getFilesByName(SHEET_NAME);
    if (files.hasNext()) {
      ss = SpreadsheetApp.open(files.next());
    } else {
      ss = SpreadsheetApp.create(SHEET_NAME);
      var f = DriveApp.getFileById(ss.getId());
      folder.addFile(f);
      DriveApp.getRootFolder().removeFile(f);
    }
  }
  var sheet = ss.getSheetByName("KetQua");
  if (!sheet) {
    sheet = ss.insertSheet("KetQua");
    sheet.appendRow(HEADER);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER);
  }
  return sheet;
}

function doGet(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (!e || e.parameter.action !== "load") {
      return jsonOut({ ok: false, error: "unknown action" });
    }
    // GET không mang được secret trong URL an toàn nên chỉ cho đọc khi
    // có tham số secret trùng (web app luôn gửi kèm).
    if (e.parameter.secret !== SECRET) {
      return jsonOut({ ok: false, error: "forbidden" });
    }
    var file = getDbFile(getFolder());
    if (!file) return jsonOut({ ok: true, db: null });
    var db = JSON.parse(file.getBlob().getDataAsString());
    return jsonOut({ ok: true, db: db });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var body = JSON.parse(e.postData.contents || "{}");
    if (!checkSecret(body)) {
      return jsonOut({ ok: false, error: "forbidden" });
    }
    if (body.action === "save") {
      var folder = getFolder();
      var content = JSON.stringify(body.db);
      var file = getDbFile(folder);
      if (file) {
        file.setContent(content);
      } else {
        folder.createFile(DB_FILE_NAME, content, MimeType.PLAIN_TEXT);
      }
      return jsonOut({ ok: true });
    }
    if (body.action === "log") {
      var row = body.row;
      if (!row || !row.length) return jsonOut({ ok: false, error: "empty row" });
      getSheet().appendRow(row);
      return jsonOut({ ok: true });
    }
    return jsonOut({ ok: false, error: "unknown action" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
