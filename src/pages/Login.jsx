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
        localStorage.setItem("user", JSON.stringify(data.user));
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
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-10 bg-[#710e16]">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-linear-to-br from-[#8f1420] via-[#650b13] to-[#35050b]" />

      {/* ÁNH SÁNG TRANG TRÍ */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-red-400/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-yellow-400/10 blur-3xl" />

      {/* HOA MAI TRANG TRÍ */}
      <div className="absolute top-10 left-5 sm:left-16 text-5xl sm:text-7xl opacity-70 animate-pulse select-none">
        🌼
      </div>

      <div className="absolute top-28 right-5 sm:right-20 text-4xl sm:text-6xl opacity-60 select-none">
        🌸
      </div>

      <div className="absolute bottom-12 left-8 sm:left-24 text-4xl sm:text-6xl opacity-50 select-none">
        🌺
      </div>

      <div className="absolute bottom-20 right-8 sm:right-24 text-5xl opacity-60 select-none">
        🌼
      </div>

      {/* ĐÈN LỒNG */}
      <div className="absolute top-0 left-[12%] flex flex-col items-center opacity-80">
        <div className="w-0.5 h-12 bg-yellow-400" />
        <div className="text-5xl drop-shadow-[0_0_15px_rgba(255,190,50,0.5)]">
          🏮
        </div>
      </div>

      <div className="absolute top-0 right-[12%] flex flex-col items-center opacity-80">
        <div className="w-0.5 h-16 bg-yellow-400" />
        <div className="text-5xl drop-shadow-[0_0_15px_rgba(255,190,50,0.5)]">
          🏮
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full max-w-md">

        {/* LỜI CHÚC */}
        <div className="text-center mb-7 text-[#ffe7a0]">

          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-yellow-300 text-xl">✦</span>
            <span className="text-sm tracking-[0.35em] font-semibold">
              HAPPY NEW YEAR
            </span>
            <span className="text-yellow-300 text-xl">✦</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-wider drop-shadow-lg">
            CHÚC MỪNG
          </h1>

          <h2 className="text-4xl sm:text-5xl font-black text-[#ffdc79] mt-1 drop-shadow-lg">
            NĂM MỚI
          </h2>

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="text-yellow-300">✧</span>
            <span className="text-xl font-bold tracking-[0.2em]">
              ĐINH MÙI 2027
            </span>
            <span className="text-yellow-300">✧</span>
          </div>

          <p className="mt-3 text-sm text-[#ffdda6]">
            An khang thịnh vượng · Vạn sự như ý
          </p>
        </div>

        {/* LOGIN CARD */}
        <div className="relative bg-[#fffaf0] rounded-4xl shadow-[0_25px_80px_rgba(0,0,0,0.4)] overflow-hidden border-[3px] border-[#e9bd60]">

          {/* VIỀN TRANG TRÍ */}
          <div className="absolute inset-2 border border-[#d9ad56]/50 rounded-3xl pointer-events-none" />

          <div className="relative px-8 pt-9 pb-9">

            {/* LINH VẬT */}
            <div className="flex justify-center mb-4">
              <div className="relative w-28 h-28 rounded-full bg-linear-to-br from-[#fff0c9] to-[#f8d98d] border-4 border-[#e5b956] shadow-lg flex items-center justify-center">

                <img
                  src="/logo.png"
                  alt="Logo"
                  className="w-20 h-20 object-contain"
                />

                <span className="absolute -bottom-2 -right-2 text-3xl drop-shadow-md">
                  🐐
                </span>
              </div>
            </div>

            <div className="text-center mb-7">
              <h3 className="text-2xl font-black text-[#8b1720]">
                Quản lý giờ làm
              </h3>

              <p className="text-sm text-[#9d7652] mt-2">
                Khởi đầu năm mới – Thành công mới!
              </p>

              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="h-px w-12 bg-[#dfb75d]" />
                <span className="text-[#d49b32] text-lg">✿</span>
                <div className="h-px w-12 bg-[#dfb75d]" />
              </div>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin}>

              {/* USERNAME */}
              <div className="mb-5">
                <label className="block text-sm font-bold text-[#713a27] mb-2">
                  Tên đăng nhập
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b68b53]">
                    👤
                  </span>

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Nhập username"
                    autoComplete="username"
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-[#e8d4ad] bg-white text-[#713a27] outline-none transition focus:border-[#bd762b] focus:ring-4 focus:ring-[#f5dfb5]"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="mb-5">
                <label className="block text-sm font-bold text-[#713a27] mb-2">
                  Mật khẩu
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b68b53]">
                    🔒
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    autoComplete="current-password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-[#e8d4ad] bg-white text-[#713a27] outline-none transition focus:border-[#bd762b] focus:ring-4 focus:ring-[#f5dfb5]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg text-[#a98760] hover:bg-[#fff2d7] transition"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {message && (
                <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                  ⚠️ {message}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 py-3 rounded-xl bg-linear-to-r from-[#a71924] via-[#c3222d] to-[#92111c] hover:from-[#8d111b] hover:to-[#78101a] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-[#fff2ce] font-bold text-base shadow-lg shadow-red-900/20 border border-[#e9b95b] transition-all duration-200"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Đang đăng nhập...
                  </span>
                ) : (
                  <span>🌸 ĐĂNG NHẬP 🌸</span>
                )}
              </button>
            </form>

            {/* LỜI CHÚC */}
            <div className="mt-7 text-center">
              <p className="text-xs text-[#a77c4e]">
                Chúc bạn một năm mới
              </p>

              <p className="text-sm font-bold text-[#a51b25] mt-1">
                Sức khỏe · May mắn · Thành công
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-6">
          <p className="text-xs text-[#f5dca9]/80">
            © 2027 Quản lý giờ làm
          </p>

          <p className="text-xs text-[#e9c17e]/70 mt-2">
            🐐 Xuân Đinh Mùi – Tài lộc đầy nhà 🧧
          </p>
        </div>
      </div>
    </div>
  );
}
