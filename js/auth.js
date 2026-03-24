// ============================================================
// НИИЧАЗ — Авторизация
// Пользователи хранятся здесь. Для добавления/удаления
// редактируй массив USERS и загружай файл на GitHub.
// ============================================================

const USERS = [
  {
    id: "001",
    name: "Захаров Алексей Дмитриевич",
    login: "admin",
    password: "niichaz_top",
    role: "Директор института",
    level: "admin",
    department: "Руководство"
  },
  {
    id: "002",
    name: "Морозов Игорь Васильевич",
    login: "morozov",
    password: "zona2024",
    role: "Ведущий научный сотрудник",
    level: "senior",
    department: "Аномалистика"
  },
  {
    id: "003",
    name: "Петров Сергей Олегович",
    login: "petrov",
    password: "lab001",
    role: "Лаборант",
    level: "junior",
    department: "Биология"
  }
];

const Auth = (() => {
  const KEY = "niichaz_session";

  function login(loginInput, pw) {
    const user = USERS.find(u => u.login === loginInput.trim() && u.password === pw);
    if (!user) return { success: false };
    const session = {
      id: user.id, name: user.name, login: user.login,
      role: user.role, level: user.level, department: user.department,
      loginTime: new Date().toISOString()
    };
    sessionStorage.setItem(KEY, JSON.stringify(session));
    return { success: true, user: session };
  }

  function logout() { sessionStorage.removeItem(KEY); }

  function getSession() {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function hasAccess(required) {
    const s = getSession();
    if (!s) return false;
    const levels = ["junior", "senior", "admin"];
    return levels.indexOf(s.level) >= levels.indexOf(required);
  }

  function isLoggedIn() { return !!getSession(); }

  return { login, logout, getSession, hasAccess, isLoggedIn };
})();
