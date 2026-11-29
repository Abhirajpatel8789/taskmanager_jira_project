import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [data, setData] = useState([]);
  const [draggedTask, setDraggedTask] = useState(null);
  const [dragging, setDragging] = useState(false);

  const nav = useNavigate();

  // =====================================================
  // GET ALL TASKS
  // =====================================================
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get(
          import.meta.env.VITE_BACKEND_URL + "/task",
          {
            withCredentials: true,
          }
        );

        console.log("Tasks:", res.data);

        setData(res.data.Data || []);
      } catch (error) {
        console.log("GET TASK ERROR:", error);
      }
    };

    getData();
  }, []);

  // =====================================================
  // FILTER
  // =====================================================
  const pendingTasks = data.filter(
    (item) => item.status === "pending"
  );

  const workingTasks = data.filter(
    (item) => item.status === "working"
  );

  const completedTasks = data.filter(
    (item) => item.status === "completed"
  );

  // =====================================================
  // DRAG START
  // =====================================================
  const handleDragStart = (e, taskId) => {
    console.log("DRAG START");
    console.log("Task ID:", taskId);

    setDraggedTask(taskId);
    setDragging(true);

    e.dataTransfer.effectAllowed = "move";

    // Standard MIME type
    e.dataTransfer.setData(
      "text/plain",
      taskId
    );
  };

  // =====================================================
  // DRAG END
  // =====================================================
  const handleDragEnd = () => {
    console.log("DRAG END");

    setDraggedTask(null);
    setDragging(false);
  };

  // =====================================================
  // DRAG OVER
  // =====================================================
  const handleDragOver = (e) => {
    e.preventDefault();

    e.dataTransfer.dropEffect = "move";
  };

  // =====================================================
  // DROP
  // =====================================================
  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("========== DROP ==========");
    console.log("New Status:", newStatus);

    const id =
      draggedTask ||
      e.dataTransfer.getData("text/plain");

    console.log("Task ID:", id);

    if (!id) {
      console.log("❌ Task ID nahi mila");
      return;
    }

    const oldTask = data.find(
      (item) => item._id === id
    );

    if (!oldTask) {
      console.log("❌ Task nahi mila");
      return;
    }

    console.log(
      "Old Status:",
      oldTask.status
    );

    // Same column me drop
    if (oldTask.status === newStatus) {
      console.log("Same status hai");
      setDraggedTask(null);
      setDragging(false);
      return;
    }

    // =================================================
    // UI UPDATE
    // =================================================
    setData((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              status: newStatus,
            }
          : item
      )
    );

    // =================================================
    // BACKEND UPDATE
    // =================================================
    try {
      const res = await axios.patch(
        import.meta.env.VITE_BACKEND_URL +
          `/task/change-status/${id}`,
        {
          status: newStatus,
        },
        {
          withCredentials: true,
        }
      );

      console.log(
        "✅ Backend response:",
        res.data
      );

      console.log(
        "✅ Status changed:",
        newStatus
      );
    } catch (error) {
      console.log(
        "❌ STATUS UPDATE ERROR:",
        error
      );

      // Backend fail hua
      // purana status wapas
      setData((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                status: oldTask.status,
              }
            : item
        )
      );
    }

    setDraggedTask(null);
    setDragging(false);
  };

  // =====================================================
  // TASK CARD
  // =====================================================
  const TaskCard = ({ item, type }) => {
    let borderColor = "";
    let badgeColor = "";
    let statusColor = "";
    let statusText = "";

    if (type === "pending") {
      borderColor =
        "border-yellow-400/10 hover:border-yellow-400/30";

      badgeColor =
        "bg-yellow-400/10 text-yellow-400";

      statusColor = "text-yellow-400";

      statusText = "Pending";
    }

    if (type === "working") {
      borderColor =
        "border-blue-400/10 hover:border-blue-400/30";

      badgeColor =
        "bg-blue-400/10 text-blue-400";

      statusColor = "text-blue-400";

      statusText = "In Process";
    }

    if (type === "completed") {
      borderColor =
        "border-green-400/10 hover:border-green-400/30";

      badgeColor =
        "bg-green-400/10 text-green-400";

      statusColor = "text-green-400";

      statusText = "Completed";
    }

    return (
      <article
        draggable="true"
        onDragStart={(e) =>
          handleDragStart(e, item._id)
        }
        onDragEnd={handleDragEnd}
        className={`
          group
          rounded-xl
          border
          ${borderColor}
          bg-white/6
        
          cursor-grab
          select-none
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-white/9
          hover:shadow-lg
          active:cursor-grabbing
          ${
            dragging &&
            draggedTask === item._id
              ? "opacity-50 scale-95"
              : ""
          }
        `}
      >
        {/* ================= TITLE + PRIORITY ================= */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">
              {item.title}
            </h3>

            <p className="mt-1 line-clamp-2 text-sm text-slate-400">
              {item.desc}
            </p>
          </div>

          <span
            className={`
              shrink-0
              rounded-full
              px-3
              py-1
              text-xs
              font-medium
              capitalize
              ${badgeColor}
            `}
          >
            {item.priority}
          </span>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <div className="flex items-center gap-2">
            <span
              className={`
                h-2
                w-2
                rounded-full
                ${
                  type === "pending"
                    ? "bg-yellow-400"
                    : type === "working"
                    ? "bg-blue-400"
                    : "bg-green-400"
                }
              `}
            />

            <span
              className={`text-xs ${statusColor}`}
            >
              {statusText}
            </span>
          </div>

          {/* EDIT */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();

              nav(
                `/edit?title=${encodeURIComponent(
                  item.title
                )}&desc=${encodeURIComponent(
                  item.desc
                )}&priority=${encodeURIComponent(
                  item.priority
                )}&status=${encodeURIComponent(
                  item.status
                )}&id=${item._id}`
              );
            }}
            className={`
              cursor-pointer
              text-xs
              font-medium
              ${statusColor}
              opacity-0
              transition-all
              duration-300
              group-hover:opacity-100
            `}
          >
            Edit →
          </button>
        </div>
      </article>
    );
  };

  // =====================================================
  // EMPTY STATE
  // =====================================================
  const EmptyState = ({ type }) => {
    let bgColor = "";
    let textColor = "";
    let message = "";

    if (type === "pending") {
      bgColor = "bg-yellow-400/10";
      textColor = "text-yellow-400";
      message = "No pending tasks";
    }

    if (type === "working") {
      bgColor = "bg-blue-400/10";
      textColor = "text-blue-400";
      message = "No tasks in process";
    }

    if (type === "completed") {
      bgColor = "bg-green-400/10";
      textColor = "text-green-400";
      message = "No completed tasks";
    }

    return (
      <div className="flex min-h-72 items-center justify-center">
        <div className="text-center">
          <div
            className={`
              mx-auto
              mb-3
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              ${bgColor}
            `}
          >
            {type === "pending" && (
              <svg
                className={`h-6 w-6 ${textColor}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                />

                <path
                  strokeLinecap="round"
                  d="M12 7v5l3 2"
                />
              </svg>
            )}

            {type === "working" && (
              <svg
                className={`h-6 w-6 ${textColor}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6l4 2"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="9"
                />
              </svg>
            )}

            {type === "completed" && (
              <svg
                className={`h-6 w-6 ${textColor}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12l4 4L19 6"
                />
              </svg>
            )}
          </div>

          <p className="text-sm text-slate-500">
            {message}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* ================================================= */}
      {/* NAVBAR */}
      {/* ================================================= */}

      <Navbar />

      {/* ================================================= */}
      {/* BACKGROUND */}
      {/* ================================================= */}

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* ================================================= */}
      {/* MAIN */}
      {/* ================================================= */}

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Task Manager
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Organize your tasks and stay productive
            </p>
          </div>

          <button
            onClick={() => nav("/new")}
            type="button"
            className="group relative cursor-pointer overflow-hidden rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/30 active:translate-y-0"
          >
            <span className="relative z-10">
              + New Task
            </span>

            <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>
        </div>

        {/* ================================================= */}
        {/* THREE COLUMNS */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* ================================================= */}
          {/* PENDING */}
          {/* ================================================= */}

          <section
            onDragOver={handleDragOver}
            onDrop={(e) =>
              handleDrop(e, "pending")
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              p-5
              shadow-2xl
              shadow-black/20
              backdrop-blur-2xl
            "
          >
            {/* HEADER */}

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/30" />

                <h2 className="text-lg font-semibold text-white">
                  Pending
                </h2>
              </div>

              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-yellow-400/10 px-2 text-xs font-semibold text-yellow-400">
                {pendingTasks.length}
              </span>
            </div>

            {/* TASK AREA */}

            <div className="min-h-80 rounded-xl border border-dashed border-white/10 bg-black/10 p-4">
              {pendingTasks.length > 0 ? (
                <div className="space-y-3">
                  {pendingTasks.map((item) => (
                    <TaskCard
                      key={item._id}
                      item={item}
                      type="pending"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState type="pending" />
              )}
            </div>
          </section>

          {/* ================================================= */}
          {/* WORKING */}
          {/* ================================================= */}

          <section
            onDragOver={handleDragOver}
            onDrop={(e) =>
              handleDrop(e, "working")
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              p-5
              shadow-2xl
              shadow-black/20
              backdrop-blur-2xl
            "
          >
            {/* HEADER */}

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/30" />

                <h2 className="text-lg font-semibold text-white">
                  In Process
                </h2>
              </div>

              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-blue-400/10 px-2 text-xs font-semibold text-blue-400">
                {workingTasks.length}
              </span>
            </div>

            {/* TASK AREA */}

            <div className="min-h-80 rounded-xl border border-dashed border-white/10 bg-black/10 p-4">
              {workingTasks.length > 0 ? (
                <div className="space-y-3">
                  {workingTasks.map((item) => (
                    <TaskCard
                      key={item._id}
                      item={item}
                      type="working"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState type="working" />
              )}
            </div>
          </section>

          {/* ================================================= */}
          {/* COMPLETED */}
          {/* ================================================= */}

          <section
            onDragOver={handleDragOver}
            onDrop={(e) =>
              handleDrop(e, "completed")
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              p-5
              shadow-2xl
              shadow-black/20
              backdrop-blur-2xl
            "
          >
            {/* HEADER */}

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-green-400 shadow-lg shadow-green-400/30" />

                <h2 className="text-lg font-semibold text-white">
                  Completed
                </h2>
              </div>

              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-green-400/10 px-2 text-xs font-semibold text-green-400">
                {completedTasks.length}
              </span>
            </div>

            {/* TASK AREA */}

            <div className="min-h-80 rounded-xl border border-dashed border-white/10 bg-black/10 p-4">
              {completedTasks.length > 0 ? (
                <div className="space-y-3">
                  {completedTasks.map((item) => (
                    <TaskCard
                      key={item._id}
                      item={item}
                      type="completed"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState type="completed" />
              )}
            </div>
          </section>
        </div>

        {/* ================================================= */}
        {/* BOTTOM */}
        {/* ================================================= */}

        <p className="mt-10 text-center text-xs text-slate-600">
          Organize your work • Stay productive
        </p>
      </main>
    </div>
  );
};

export default Home;