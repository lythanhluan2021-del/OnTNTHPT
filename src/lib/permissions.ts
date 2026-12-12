import { User } from "@/types";

/**
 * Phân quyền Giáo viên theo trường (12/12/2026, triển khai nhiều trường).
 *
 * Nguyên tắc:
 * - admin: toàn quyền mọi trường.
 * - teacher: chỉ quản lý HỌC SINH cùng trường (`school`) với mình —
 *   cấp tài khoản HS, sửa thông tin/reset mật khẩu/khóa-mở HS trường mình,
 *   xem tiến trình + bài nộp của HS trường mình.
 * - teacher KHÔNG được: tạo/sửa/xóa admin hay giáo viên khác, đụng HS
 *   trường khác, sửa ngân hàng/cấu hình hệ thống, mở đáp án thi thử
 *   toàn hệ thống (chỉ mở riêng cho trường mình, 12/12/2026), xóa dữ
 *   liệu hệ thống (kể cả xóa tài khoản HS — chỉ khóa/mở bằng isActive).
 * - HS cũ chưa gán trường (school rỗng): chỉ admin quản lý được cho tới
 *   khi admin gán trường; giáo viên không thấy để tránh lộ dữ liệu chéo.
 *
 * File này thuần logic (không import DB) để test độc lập được.
 */

export function normalizeSchool(school?: string | null): string {
  return (school || "").trim().toLowerCase().replace(/\s+/g, " ");
}

export function sameSchool(a?: string | null, b?: string | null): boolean {
  const na = normalizeSchool(a);
  const nb = normalizeSchool(b);
  return na.length > 0 && na === nb;
}

export function isAdmin(user: Pick<User, "role"> | null | undefined): boolean {
  return user?.role === "admin";
}

export function isTeacher(user: Pick<User, "role"> | null | undefined): boolean {
  return user?.role === "teacher";
}

export function isStaff(user: Pick<User, "role"> | null | undefined): boolean {
  return isAdmin(user) || isTeacher(user);
}

/** Giáo viên đã được admin gán trường chưa — chưa gán thì không quản lý HS nào. */
export function teacherHasSchool(actor: Pick<User, "role" | "school">): boolean {
  return isTeacher(actor) && normalizeSchool(actor.school).length > 0;
}

/**
 * Actor có được mở/khóa đáp án thi thử cho phạm vi này không (12/12/2026).
 * - school rỗng = mở TOÀN hệ thống: chỉ admin.
 * - school có tên: admin mọi trường; giáo viên chỉ trường của mình.
 */
export function canRevealAnswersForSchool(
  actor: Pick<User, "role" | "school">,
  school?: string | null
): boolean {
  if (isAdmin(actor)) return true;
  if (!teacherHasSchool(actor)) return false;
  return sameSchool(actor.school, school);
}

/**
 * Actor có được quản lý (xem/sửa/reset mật khẩu/khóa-mở) target không.
 * Admin: mọi tài khoản. Teacher: chỉ HS cùng trường.
 */
export function canManageUser(
  actor: Pick<User, "role" | "school">,
  target: Pick<User, "role" | "school">
): boolean {
  if (isAdmin(actor)) return true;
  if (!teacherHasSchool(actor)) return false;
  return target.role === "student" && sameSchool(actor.school, target.school);
}

/** Danh sách user actor được nhìn thấy trong trang quản trị. */
export function visibleUsers<T extends Pick<User, "role" | "school">>(
  actor: Pick<User, "role" | "school">,
  users: T[]
): T[] {
  if (isAdmin(actor)) return users;
  if (!teacherHasSchool(actor)) return [];
  return users.filter((u) => u.role === "student" && sameSchool(actor.school, u.school));
}

/** ID các HS actor được xem tiến trình/bài nộp. */
export function visibleStudentIds(
  actor: Pick<User, "role" | "school">,
  users: Pick<User, "id" | "role" | "school">[]
): Set<string> | null {
  // null = admin, không giới hạn.
  if (isAdmin(actor)) return null;
  if (!teacherHasSchool(actor)) return new Set();
  return new Set(
    users
      .filter((u) => u.role === "student" && sameSchool(actor.school, u.school))
      .map((u) => u.id)
  );
}

/**
 * Lọc patch sửa user theo quyền actor. Trả về patch an toàn hoặc lỗi.
 * Teacher chỉ sửa được: fullName, className, schoolYear, isActive, password
 * (reset mật khẩu HS trường mình). Không đổi role/school/username/accountType.
 */
export function sanitizeUserPatch(
  actor: Pick<User, "role" | "school" | "id">,
  target: Pick<User, "role" | "school" | "id">,
  body: Record<string, unknown>
): { ok: true; patch: Partial<User> } | { ok: false; message: string } {
  if (!canManageUser(actor, target)) {
    return { ok: false, message: "Tài khoản này không thuộc phạm vi quản lý của bạn." };
  }

  if (isTeacher(actor)) {
    const patch: Partial<User> = {};
    if (typeof body.fullName === "string" && body.fullName.trim()) patch.fullName = body.fullName.trim();
    if (typeof body.className === "string" && body.className.trim()) patch.className = body.className.trim();
    if (typeof body.schoolYear === "string" && body.schoolYear.trim()) patch.schoolYear = body.schoolYear.trim();
    if (typeof body.isActive === "boolean") patch.isActive = body.isActive;
    if (typeof body.password === "string" && body.password.trim()) patch.password = body.password;
    if (Object.keys(patch).length === 0) {
      return { ok: false, message: "Không có thông tin hợp lệ để cập nhật." };
    }
    return { ok: true, patch };
  }

  // Admin: toàn quyền, nhưng không tự hạ quyền/khóa chính mình để tránh
  // mất quyền quản trị hệ thống.
  const patch: Partial<User> = { ...(body as Partial<User>) };
  delete patch.id;
  delete patch.createdAt;
  if (actor.id === target.id) {
    if (patch.role && patch.role !== "admin") {
      return { ok: false, message: "Không thể tự hạ quyền quản trị của chính mình." };
    }
    if (patch.isActive === false) {
      return { ok: false, message: "Không thể tự khóa tài khoản quản trị của chính mình." };
    }
  }
  if (typeof patch.school === "string") patch.school = patch.school.trim();
  return { ok: true, patch };
}

/**
 * Chuẩn hoá dữ liệu tạo tài khoản theo quyền actor.
 * Teacher: ép role=student, school=trường của giáo viên, accountType=official
 * bất kể client gửi gì. Admin: giữ lựa chọn, nhưng tạo teacher bắt buộc có trường.
 */
export function sanitizeNewUser(
  actor: Pick<User, "role" | "school">,
  input: {
    username?: string;
    fullName?: string;
    className?: string;
    school?: string;
    schoolYear?: string;
    role?: string;
    accountType?: string;
    password?: string;
    isActive?: boolean;
  }
):
  | { ok: true; user: Omit<User, "id" | "createdAt"> }
  | { ok: false; message: string } {
  const username = (input.username || "").trim().toLowerCase();
  const fullName = (input.fullName || "").trim();
  if (!username || !fullName) {
    return { ok: false, message: "Vui lòng cung cấp Tên đăng nhập và Họ tên người dùng." };
  }

  if (isTeacher(actor)) {
    if (!teacherHasSchool(actor)) {
      return {
        ok: false,
        message: "Tài khoản giáo viên chưa được quản trị viên gán trường nên chưa cấp được tài khoản học sinh.",
      };
    }
    return {
      ok: true,
      user: {
        username,
        fullName,
        role: "student",
        className: input.className?.trim() || "12A1",
        school: (actor.school || "").trim(),
        schoolYear: input.schoolYear || "2026-2027",
        password: input.password,
        isActive: input.isActive !== undefined ? input.isActive : true,
        accountType: "official",
      },
    };
  }

  if (!isAdmin(actor)) {
    return { ok: false, message: "Tài khoản này không có quyền cấp tài khoản." };
  }

  const role = input.role === "admin" || input.role === "teacher" ? input.role : "student";
  const school = (input.school || "").trim();
  if (role === "teacher" && !school) {
    return { ok: false, message: "Cấp quyền giáo viên phải gán trường cho giáo viên đó." };
  }
  const accountType =
    input.accountType === "free" || input.accountType === "official"
      ? input.accountType
      : input.className && input.className.toLowerCase().includes("tự do")
        ? "free"
        : "official";

  return {
    ok: true,
    user: {
      username,
      fullName,
      role,
      className: input.className?.trim() || (role === "student" ? "12A1" : "Tổ Tin"),
      school: school || undefined,
      schoolYear: input.schoolYear || "2026-2027",
      password: input.password,
      isActive: input.isActive !== undefined ? input.isActive : true,
      accountType,
    },
  };
}
