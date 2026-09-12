import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setMessage("Vui lòng nhập đầy đủ Username và mật khẩu.");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "login",
          username,
          password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        navigate("/profile", { replace: true });
      } else {
        setMessage(
          data.message || "Username hoặc mật khẩu không đúng."
        );
      }
    } catch (error) {
      console.error(error);

      setMessage("Không thể kết nối đến máy chủ.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4">

      {/* CARD */}
      <div className="w-full max-w-md">

        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">

          {/* HEADER */}
          <div className="px-8 pt-10 pb-8 text-center">

            {/* LOGO */}
            <div className="flex justify-center mb-6">
              <div className="w-28 h-28 rounded-3xl bg-white shadow-lg border border-slate-100 flex items-center justify-center p-4">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-slate-800">
              Quản lý giờ làm
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Đăng nhập để tiếp tục
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="px-8 pb-10"
          >

            {/* USERNAME */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Username
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  👤
                </span>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nhập username"
                  autoComplete="username"
                  className="
                    w-full
                    h-12
                    pl-11 pr-4
                    rounded-xl
                    border border-slate-200
                    bg-slate-50
                    text-slate-800
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-slate-400
                    focus:ring-4
                    focus:ring-slate-100
                  "
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Mật khẩu
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  autoComplete="current-password"
                  className="
                    w-full
                    h-12
                    pl-11 pr-12
                    rounded-xl
                    border border-slate-200
                    bg-slate-50
                    text-slate-800
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-slate-400
                    focus:ring-4
                    focus:ring-slate-100
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    w-9 h-9
                    rounded-lg
                    text-slate-400
                    hover:bg-slate-100
                    transition
                  "
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* MESSAGE */}
            {message && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                {message}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                h-12
                rounded-xl
                bg-slate-800
                hover:bg-slate-900
                active:scale-[0.98]
                disabled:bg-slate-400
                disabled:cursor-not-allowed
                text-white
                font-semibold
                shadow-lg
                shadow-slate-200
                transition-all
              "
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Đang đăng nhập...
                </span>
              ) : (
                "Đăng nhập"
              )}
            </button>

          </form>
        </div>

        {/* FOOTER */}
        <p className="text-center text-xs text-slate-400 mt-6">
          © 2026 Quản lý giờ làm
        </p>

      </div>
    </div>
  );
}