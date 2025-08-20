import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useState } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [activeProject, setActiveProject] = useState("Project A");

  // dummy data
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
    datasets: [
      {
        label: "Pertumbuhan Pengguna",
        data: [12, 19, 30, 25, 40, 60],
        fill: true,
        backgroundColor: "rgba(75,192,192,0.2)",
        borderColor: "#4bc0c0",
        tension: 0.3,
      },
    ],
  };

  const barData = {
    labels: ["Python", "R", "JavaScript", "SQL", "Go"],
    datasets: [
      {
        label: "Tingkat Penggunaan",
        data: [65, 59, 80, 81, 56],
        backgroundColor: ["#36a2eb", "#ff6384", "#ffcd56", "#4bc0c0", "#9966ff"],
      },
    ],
  };

  const doughnutData = {
    labels: ["Selesai", "Menunggu", "Gagal"],
    datasets: [
      {
        data: [300, 50, 100],
        backgroundColor: ["#2ecc71", "#f1c40f", "#e74c3c"],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "250px",
          background: "#2c3e50",
          color: "#ecf0f1",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Profile/Settings */}
        <div
          style={{
            marginBottom: "30px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: "#3498db",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              color: "#fff",
              fontSize: "16px",
            }}
          >
            U
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: "bold" }}>User Name</p>
            <p style={{ margin: 0, fontSize: "12px", color: "#bdc3c7" }}>
              Settings
            </p>
          </div>
        </div>

        {/* Projects */}
        <div>
          <h2 style={{ color: "#fff", marginBottom: "20px" }}>📂 Projects</h2>
          <button
            style={{
              padding: "10px",
              borderRadius: "8px",
              background: "#3498db",
              color: "#fff",
              border: "none",
              marginBottom: "15px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            + Tambah Project
          </button>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {["Project A", "Project B", "Project C"].map((project) => (
              <li
                key={project}
                onClick={() => setActiveProject(project)}
                style={{
                  marginBottom: "10px",
                  cursor: "pointer",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  background:
                    activeProject === project ? "#2980b9" : "transparent",
                  fontWeight: activeProject === project ? "bold" : "normal",
                  color: activeProject === project ? "#fff" : "#ecf0f1",
                }}
              >
                {project}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px" }}>
        {/* Upload CSV */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            marginBottom: "24px",
          }}
        >
          <h3>📤 Upload Dataset CSV</h3>
          <input type="file" accept=".csv" />
        </div>

        {/* Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Pertumbuhan Pengguna</h3>
            <Line data={lineData} />
          </div>

          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Penggunaan Teknologi</h3>
            <Bar data={barData} />
          </div>

          <div
            style={{
              gridColumn: "span 2",
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h3>Status Tugas</h3>
            <div style={{ width: "400px", height: "400px", margin: "0 auto" }}>
              <Doughnut
                data={doughnutData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "bottom",
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
