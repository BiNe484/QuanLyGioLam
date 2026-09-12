import { useEffect, useState } from "react";

export default function Profile() {

  // =========================
  // USER
  // =========================

  const [user, setUser] = useState(null);


  // =========================
  // CURRENT MONTH
  // =========================

  const now = new Date();

  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();
  
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const [availableYears, setAvailableYears] = useState([]);

  // =========================
  // SALARY
  // =========================

  const [salary, setSalary] = useState(null);
  const [salaryInput, setSalaryInput] = useState("");
  const [salaryLoading, setSalaryLoading] = useState(true);
  const [salarySaving, setSalarySaving] = useState(false);
  const [salaryMessage, setSalaryMessage] = useState("");


  // =========================
  // ATTENDANCE
  // =========================

  const [attendance, setAttendance] = useState([]);

  const [workDays, setWorkDays] = useState(0);
  const [totalHours, setTotalHours] = useState(0);

  const [attendanceRegularSalary, setAttendanceRegularSalary] = useState(0);
  const [attendanceHolidaySalary, setAttendanceHolidaySalary] = useState(0);

  const [attendanceLoading, setAttendanceLoading] = useState(true);
  const [attendanceSaving, setAttendanceSaving] = useState(false);

  const [attendanceMessage, setAttendanceMessage] = useState("");


  // =========================
  // BRANCHES
  // =========================

  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("all");


  // =========================
  // FORM
  // =========================

  const [date, setDate] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [branch, setBranch] = useState("");


  // =========================
  // LOAD USER
  // =========================

  useEffect(() => {

    const userData =
      localStorage.getItem("user");

    if (userData) {
      setUser(JSON.parse(userData));
    }

  }, []);

  // =========================
  // LOAD AVAILABLE YEARS
  // =========================

  useEffect(() => {

    if (!user?.username) return;

    async function loadAvailableMonths() {

      try {

        const response = await fetch(
          import.meta.env.VITE_API_URL,
          {
            method: "POST",

            body: JSON.stringify({
              action: "getAvailableMonths",
              username: user.username
            })
          }
        );

        const data = await response.json();

        if (data.success) {

          const years = [
            ...new Set(
              (data.months || []).map(
                item => Number(item.year)
              )
            )
          ].sort((a, b) => b - a);

          // Luôn cho phép xem năm hiện tại
          if (!years.includes(currentYear)) {
            years.unshift(currentYear);
          }

          setAvailableYears(years);
        }

      } catch (error) {

        console.error(
          "Load available months error:",
          error
        );

      }

    }

    loadAvailableMonths();

  }, [user]);
  // =========================
  // LOAD SALARY
  // =========================

  useEffect(() => {

    if (!user?.username) return;

    async function loadSalary() {

      setSalaryLoading(true);
      setSalaryMessage("");

      try {

        const response = await fetch(
          import.meta.env.VITE_API_URL,
          {
            method: "POST",

            body: JSON.stringify({
              action: "getSalary",
              username: user.username,
              month: selectedMonth,
              year: selectedYear
            })
          }
        );


        const data =
          await response.json();


        if (data.success) {

          setSalary(data.salary);

          if (data.salary) {

            setSalaryInput(
              data.salary.salaryPerHour
            );

          }

        } else {

          setSalaryMessage(
            data.message ||
            "Không thể lấy thông tin lương."
          );

        }

      } catch (error) {

        console.error(error);

        setSalaryMessage(
          "Không thể kết nối đến máy chủ."
        );

      } finally {

        setSalaryLoading(false);

      }

    }

    loadSalary();

  }, [user, selectedMonth, selectedYear]);


  // =========================
  // LOAD BRANCHES
  // =========================

  useEffect(() => {

    async function loadBranches() {

      try {

        const response = await fetch(
          import.meta.env.VITE_API_URL,
          {
            method: "POST",

            body: JSON.stringify({
              action: "getBranches"
            })
          }
        );


        const data =
          await response.json();


        if (data.success) {

          setBranches(
            data.branches || []
          );

        }

      } catch (error) {

        console.error(
          "Load branches error:",
          error
        );

      }

    }

    loadBranches();

  }, []);


  // =========================
  // LOAD ATTENDANCE
  // =========================

  async function loadAttendance() {

    if (!user?.username) return;

    setAttendanceLoading(true);
    setAttendanceMessage("");

    try {

      const response = await fetch(
        import.meta.env.VITE_API_URL,
        {
          method: "POST",

          body: JSON.stringify({
            action: "getAttendance",

            username: user.username,

            month: selectedMonth,

            year: selectedYear
          })
        }
      );


      const data =
        await response.json();


        if (data.success) {

          const sortedAttendance = [...data.attendance].sort((a, b) => {
            const [dayA, monthA, yearA] = a.date.split("/");
            const [dayB, monthB, yearB] = b.date.split("/");

            const dateA = new Date(
              Number(yearA),
              Number(monthA) - 1,
              Number(dayA)
            );

            const dateB = new Date(
              Number(yearB),
              Number(monthB) - 1,
              Number(dayB)
            );

            return dateB - dateA;
          });

          setAttendance(
            sortedAttendance
          );

          setWorkDays(
            data.workDays || 0
          );

          setTotalHours(
            data.totalHours || 0
          );

          setAttendanceRegularSalary(
            data.regularSalary || 0
          );

          setAttendanceHolidaySalary(
            data.holidaySalary || 0
          );

      } else {

        setAttendanceMessage(
          data.message ||
          "Không thể lấy dữ liệu chấm công."
        );

      }

    } catch (error) {

      console.error(error);

      setAttendanceMessage(
        "Không thể kết nối đến máy chủ."
      );

    } finally {

      setAttendanceLoading(false);

    }

  }


  useEffect(() => {

    loadAttendance();

  }, [user, selectedMonth, selectedYear]);


  // =========================
  // SAVE SALARY
  // =========================

  async function handleSaveSalary() {

    const value =
      Number(salaryInput);


    if (!value || value <= 0) {

      setSalaryMessage(
        "Vui lòng nhập lương/giờ hợp lệ."
      );

      return;
    }


    setSalarySaving(true);
    setSalaryMessage("");


    try {

      const response = await fetch(
        import.meta.env.VITE_API_URL,
        {
          method: "POST",

          body: JSON.stringify({

            action: "saveSalary",

            username: user.username,

            month: selectedMonth,

            year: selectedYear,

            salary: value

          })
        }
      );


      const data =
        await response.json();


      if (data.success) {

        setSalary(
          data.salary
        );

        setSalaryInput(
          data.salary.salaryPerHour
        );

        setSalaryMessage(
          "Đã lưu lương/giờ tháng này."
        );

      } else {

        setSalaryMessage(
          data.message ||
          "Không thể lưu lương."
        );

      }

    } catch (error) {

      console.error(error);

      setSalaryMessage(
        "Không thể kết nối đến máy chủ."
      );

    } finally {

      setSalarySaving(false);

    }

  }


  // =========================
  // ADD ATTENDANCE
  // =========================

  async function handleAddAttendance() {

    setAttendanceMessage("");


    // Validate

    if (!date) {

      setAttendanceMessage(
        "Vui lòng chọn ngày làm."
      );

      return;
    }


    if (!checkIn) {

      setAttendanceMessage(
        "Vui lòng chọn giờ vào."
      );

      return;
    }


    if (!checkOut) {

      setAttendanceMessage(
        "Vui lòng chọn giờ ra."
      );

      return;
    }

    // =========================
    // VALIDATE GIỜ 24H
    // =========================

    const timeRegex =
      /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (!timeRegex.test(checkIn)) {

      setAttendanceMessage(
        "Giờ vào không hợp lệ. Vui lòng nhập HH:mm, ví dụ 08:30."
      );

      return;
    }

    if (!timeRegex.test(checkOut)) {

      setAttendanceMessage(
        "Giờ ra không hợp lệ. Vui lòng nhập HH:mm, ví dụ 17:30."
      );

      return;
    }


    if (!branch) {

      setAttendanceMessage(
        "Vui lòng chọn chi nhánh."
      );

      return;
    }


    setAttendanceSaving(true);


    try {

      const response = await fetch(
        import.meta.env.VITE_API_URL,
        {
          method: "POST",

          body: JSON.stringify({

            action: "addAttendance",

            username: user.username,

            date: date,

            checkIn: checkIn,

            checkOut: checkOut,

            branch: branch

          })
        }
      );


      const data =
        await response.json();


      if (!data.success) {

        setAttendanceMessage(
          data.message ||
          "Không thể thêm giờ làm."
        );

        return;
      }


      // Thành công

      setAttendanceMessage(
        "✓ Đã thêm giờ làm."
      );


      // Reset form

      setDate("");
      setCheckIn("");
      setCheckOut("");
      setBranch("");


      // Load lại dashboard

      await loadAttendance();

    } catch (error) {

      console.error(error);

      setAttendanceMessage(
        "Không thể kết nối đến máy chủ."
      );

    } finally {

      setAttendanceSaving(false);

    }

  }


  // =========================
  // DELETE ATTENDANCE
  // =========================

  async function handleDeleteAttendance(recordIds) {

    if (!recordIds?.length) return;


    const confirmed =
      window.confirm(
        "Bạn có chắc muốn xóa ca chấm công này?"
      );


    if (!confirmed) return;


    setAttendanceMessage("");


    try {

      // Xóa tất cả bản ghi nằm trong
      // ca đã được merge hiển thị

      for (const id of recordIds) {

        const response =
          await fetch(
            import.meta.env.VITE_API_URL,
            {
              method: "POST",

              body: JSON.stringify({

                action: "deleteAttendance",

                username: user.username,

                attendanceId: id

              })
            }
          );


        const data =
          await response.json();


        if (!data.success) {

          setAttendanceMessage(
            data.message ||
            "Không thể xóa giờ làm."
          );

          return;
        }

      }


      setAttendanceMessage(
        "✓ Đã xóa giờ làm."
      );


      await loadAttendance();

    } catch (error) {

      console.error(error);

      setAttendanceMessage(
        "Không thể kết nối đến máy chủ."
      );

    }

  }


  // =========================
  // FORMAT MONEY
  // =========================

  function formatMoney(value) {

    if (!value) {
      return "0 ₫";
    }

    return (
      Number(value)
        .toLocaleString("vi-VN") +
      " ₫"
    );

  }


  // =========================
  // FORMAT HOURS
  // =========================

  function formatHours(value) {

    const number =
      Number(value) || 0;


    return Number.isInteger(number)
      ? number
      : number.toFixed(2);

  }

  // =========================
  // FILTER ATTENDANCE
  // =========================

  const filteredAttendance =
    selectedBranch === "all"
      ? attendance
      : attendance.filter(
          item => item.branch === selectedBranch
        );


  // =========================
  // THỐNG KÊ THEO CHI NHÁNH
  // =========================

  const filteredWorkDays = new Set(
    filteredAttendance.map(
      item => item.date
    )
  ).size;


  const filteredTotalHours =
    filteredAttendance.reduce(
      (total, item) =>
        total + Number(item.hours || 0),
      0
    );


  // =========================
  // BONUS
  // =========================

  let bonus = 0;

  // CHỈ TÍNH THƯỞNG KHI XEM TẤT CẢ CHI NHÁNH

  if (selectedBranch === "all") {

    if (totalHours >= 200) {

      bonus = 500000;

    } else if (totalHours >= 100) {

      bonus = 300000;

    }

  }


  // =========================
  // TOTAL SALARY
  // =========================

  const salaryPerHour =
    Number(
      salary?.salaryPerHour || 0
    );


  // =========================
  // LƯƠNG THEO CHI NHÁNH
  // =========================

  const regularSalary =
    filteredAttendance.reduce(
      (total, item) => {

        // Có ngày lễ → không tính vào lương thường
        if (item.holiday) {
          return total;
        }

        return (
          total +
          Number(item.hours || 0) *
          salaryPerHour
        );

      },
      0
    );


  const holidaySalary =
    filteredAttendance.reduce(
      (total, item) => {

        // Không phải ngày lễ
        if (!item.holiday) {
          return total;
        }

        const benefit =
          Number(
            item.holiday.benefit || 1
          );

        return (
          total +
          Number(item.hours || 0) *
          salaryPerHour *
          benefit
        );

      },
      0
    );


  const estimatedSalary =
    regularSalary +
    holidaySalary;


  const totalReceived =
    estimatedSalary +
    bonus;

  // =========================
  // RENDER
  // =========================

  return (

    <div className="mx-auto w-full max-w-6xl px-4 py-6">


      {/* =========================
          TIÊU ĐỀ
      ========================= */}

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Xin chào {user?.name || "bạn"} 👋
        </p>

      </div>


      {/* =========================
          THỐNG KÊ
      ========================= */}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">


        {/* NGÀY LÀM */}

        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">

          <p className="text-sm text-gray-500">
            Số ngày làm việc
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {filteredWorkDays}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            ngày
          </p>

        </div>


        {/* GIỜ LÀM */}

        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">

          <p className="text-sm text-gray-500">
            Số giờ làm
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {formatHours(filteredTotalHours)}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            giờ
          </p>

        </div>


        {/* LƯƠNG / GIỜ */}

        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">

          <p className="text-sm text-gray-500">
            Lương / giờ
          </p>


          {salaryLoading ? (

            <p className="mt-2 text-lg font-semibold text-gray-400">
              Đang tải...
            </p>

          ) : salary ? (

            <>

              <p className="mt-2 text-2xl font-bold text-gray-900">
                {formatMoney(
                  salary.salaryPerHour
                )}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                tháng{" "}
                {String(selectedMonth).padStart(2, "0")}
                /{selectedYear}
              </p>

            </>

          ) : (

            <>

              <p className="mt-2 text-sm font-semibold text-orange-600">
                Chưa nhập
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Lương tháng này
              </p>

            </>

          )}

        </div>


        {/* THƯỞNG */}

        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">

          <p className="text-sm text-gray-500">
            Tiền thưởng
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {formatMoney(bonus)}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {selectedBranch === "all"
              ? "tính theo tổng tất cả chi nhánh"
              : "Chỉ hiển thị khi xem tất cả chi nhánh"}
          </p>

        </div>

        {/* TỔNG TIỀN */}

        <div className="rounded-xl bg-gray-900 p-5 text-white shadow-sm">

          <p className="text-sm text-gray-300">
            Tổng tiền nhận
          </p>

          <p className="mt-2 text-2xl font-bold">
            {formatMoney(totalReceived)}
          </p>

          <div className="mt-3 space-y-1 text-xs text-gray-400">

            <p>
              Lương thường:{" "}
              <span className="text-gray-200">
                {formatMoney(regularSalary)}
              </span>
            </p>

            <p>
              Lương ngày lễ:{" "}
              <span className="text-orange-300">
                {formatMoney(holidaySalary)}
              </span>
            </p>

            <p>
              Thưởng:{" "}
              <span className="text-gray-200">
                {formatMoney(bonus)}
              </span>
            </p>

          </div>

        </div>

      </div>


      {/* =========================
          NHẬP LƯƠNG
      ========================= */}

      {!salaryLoading && !salary && (

        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

          <h3 className="text-lg font-bold text-gray-900">
            Nhập lương/giờ tháng này
          </h3>

          <p className="mt-1 text-sm text-gray-500">

            Nhập mức lương theo giờ cho tháng{" "}

            {String(selectedMonth).padStart(2, "0")}
            /{selectedYear}

          </p>


          <div className="mt-5 flex flex-col gap-3 sm:flex-row">

            <div className="relative flex-1">

              <input
                type="number"
                min="0"
                value={salaryInput}
                onChange={(e) =>
                  setSalaryInput(e.target.value)
                }
                placeholder="Ví dụ: 23000"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                ₫/giờ
              </span>

            </div>


            <button
              type="button"
              onClick={handleSaveSalary}
              disabled={salarySaving}
              className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {salarySaving
                ? "Đang lưu..."
                : "Lưu lương"}

            </button>

          </div>


          {salaryMessage && (

            <p className="mt-3 text-sm text-gray-500">
              {salaryMessage}
            </p>

          )}

        </div>

      )}


      {/* =========================
          CHẤM CÔNG
      ========================= */}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">


        {/* =========================
            THÊM GIỜ
        ========================= */}

        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

          <h3 className="text-lg font-bold text-gray-900">
            Thêm giờ làm
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Nhập thông tin ca làm việc
          </p>


          <div className="mt-5 space-y-4">


            {/* NGÀY */}

            <div>

              <label className="mb-1 block text-sm font-medium text-gray-700">
                Ngày làm
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) =>
                  setDate(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
              />

            </div>

            {/* GIỜ VÀO */}

            <div>

              <label className="mb-1 block text-sm font-medium text-gray-700">
                Giờ vào
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={checkIn}
                onChange={(e) => {

                  let value =
                    e.target.value.replace(/\D/g, "");

                  if (value.length > 4) {
                    value = value.substring(0, 4);
                  }

                  if (value.length >= 3) {
                    value =
                      value.substring(0, 2) +
                      ":" +
                      value.substring(2);
                  }

                  setCheckIn(value);

                }}
                placeholder="HH:mm"
                maxLength={5}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />

              <p className="mt-1 text-xs text-gray-400">
                Nhập theo 24 giờ, ví dụ 08:30 hoặc 17:45
              </p>

            </div>

            {/* GIỜ RA */}

            <div>

              <label className="mb-1 block text-sm font-medium text-gray-700">
                Giờ ra
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={checkOut}
                onChange={(e) => {

                  let value =
                    e.target.value.replace(/\D/g, "");

                  if (value.length > 4) {
                    value = value.substring(0, 4);
                  }

                  if (value.length >= 3) {
                    value =
                      value.substring(0, 2) +
                      ":" +
                      value.substring(2);
                  }

                  setCheckOut(value);

                }}
                placeholder="HH:mm"
                maxLength={5}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />

              <p className="mt-1 text-xs text-gray-400">
                Nhập theo 24 giờ, ví dụ 12:00 hoặc 22:30
              </p>

            </div>


            {/* CHI NHÁNH */}

            <div>

              <label className="mb-1 block text-sm font-medium text-gray-700">
                Chi nhánh
              </label>

              <select
                value={branch}
                onChange={(e) =>
                  setBranch(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
              >

                <option value="">
                  Chọn chi nhánh
                </option>


                {branches.map(
                  (item, index) => (

                    <option
                      key={index}
                      value={item}
                    >
                      {item}
                    </option>

                  )
                )}

              </select>

            </div>


            {/* BUTTON */}

            <button
              type="button"
              onClick={handleAddAttendance}
              disabled={attendanceSaving}
              className="w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {attendanceSaving
                ? "Đang lưu..."
                : "Thêm giờ làm"}

            </button>


            {/* MESSAGE */}

            {attendanceMessage && (

              <p className="text-sm text-gray-500">
                {attendanceMessage}
              </p>

            )}

          </div>

        </div>


        {/* =========================
            LỊCH SỬ
        ========================= */}

        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">


          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <h3 className="text-lg font-bold text-gray-900">
                Lịch sử chấm công
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Các ca làm việc trong tháng{" "}
                {String(selectedMonth).padStart(2, "0")}
                /{selectedYear}
              </p>

            </div>


            {/* CHỌN THÁNG / NĂM */}

            <div className="flex flex-wrap gap-2">

              {/* CHI NHÁNH */}

              <select
                value={selectedBranch}
                onChange={(e) =>
                  setSelectedBranch(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              >

                <option value="all">
                  Tất cả chi nhánh
                </option>

                {branches.map(
                  (item, index) => (

                    <option
                      key={index}
                      value={item}
                    >
                      {item}
                    </option>

                  )
                )}

              </select>


              {/* THÁNG */}

              <select
                value={selectedMonth}
                onChange={(e) =>
                  setSelectedMonth(Number(e.target.value))
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              >

                {Array.from(
                  { length: 12 },
                  (_, index) => index + 1
                ).map((month) => (

                  <option
                    key={month}
                    value={month}
                  >
                    Tháng {month}
                  </option>

                ))}

              </select>


              {/* NĂM */}

              <select
                value={selectedYear}
                onChange={(e) =>
                  setSelectedYear(Number(e.target.value))
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              >

                {availableYears.map((year) => (

                  <option
                    key={year}
                    value={year}
                  >
                    {year}
                  </option>

                ))}

              </select>

            </div>

          </div>


          {/* LOADING */}

          {attendanceLoading ? (

            <div className="mt-8 rounded-lg border border-dashed border-gray-300 py-12 text-center">

              <p className="text-sm text-gray-400">
                Đang tải dữ liệu...
              </p>

            </div>

          ) : filteredAttendance.length === 0 ? (

            <div className="mt-8 rounded-lg border border-dashed border-gray-300 py-12 text-center">

              <p className="text-sm text-gray-400">
                {selectedBranch === "all"
                  ? "Chưa có dữ liệu chấm công"
                  : `Không có dữ liệu chấm công tại ${selectedBranch}`}
              </p>

            </div>

          ) : (

            /* CÓ DỮ LIỆU */

            <div className="mt-5 max-h-[520px] space-y-3 overflow-y-auto pr-2">

              {filteredAttendance.map(
                (item, index) => (

                  <div
                    key={
                      item.id ||
                      index
                    }
                    className="rounded-lg border border-gray-200 p-4"
                  >


                    {/* NGÀY + XÓA */}

                    <div className="flex items-start justify-between gap-4">

                      <div>

                        <p className="font-semibold text-gray-900">
                          {item.date}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">

                          {item.checkIn}
                          {" → "}
                          {item.checkOut}

                          {" · "}

                          {formatHours(item.hours)}
                          {" giờ"}

                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Chi nhánh:{" "}
                          <span className="font-medium text-gray-700">
                            {item.branch}
                          </span>
                        </p>

                      </div>


                      {/* DELETE */}

                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteAttendance(
                            item.recordIds || [
                              item.id
                            ]
                          )
                        }
                        className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Xóa
                      </button>

                    </div>


                    {/* =========================
                        HOLIDAY
                    ========================= */}

                    {item.holiday && (

                      <div className="mt-3 rounded-lg border border-orange-100 bg-orange-50 px-3 py-2.5">

                        <p className="text-sm font-semibold text-orange-700">

                          🎉{" "}
                          {item.holiday.name}

                        </p>

                        <p className="mt-1 text-xs text-orange-600">

                          Quyền lợi:{" "}

                          <strong>
                            ×{item.holiday.benefit}
                          </strong>

                          {item.holiday.note && (

                            <>
                              {" · "}
                              {item.holiday.note}
                            </>

                          )}

                        </p>

                      </div>

                    )}

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>

  );
}