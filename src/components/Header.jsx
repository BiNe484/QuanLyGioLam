import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  function handleLogout() {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  }

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">

        {/* Logo / tên app */}
        <div>
          <h1 className="text-lg font-bold text-gray-900">
            Quản lý giờ làm
          </h1>

          <p className="text-xs text-gray-500">
            Quản lý chấm công
          </p>
        </div>


        {/* Nhân viên */}
        <div className="flex items-center gap-4">

          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">
              {user?.name || "Nhân viên"}
            </p>

            <p className="text-xs text-gray-500">
              {user?.username || ""}
            </p>
          </div>


          <button
            onClick={handleLogout}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Đăng xuất
          </button>

        </div>

      </div>
    </header>
  );
}