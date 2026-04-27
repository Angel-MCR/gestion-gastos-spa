import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'

export default function GraficasView({ ahorroData }) {
  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Graficas de ahorro</h2>
          <p>Visualiza tu progreso semana a semana sin recargar la pagina</p>
        </div>
      </header>

      <div className="charts-grid">
        <article className="chart-card">
          <h3>Ahorro por semana</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ahorroData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semana" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="ahorro" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="chart-card">
          <h3>Tendencia acumulada</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={ahorroData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semana" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="ahorro" stroke="#0f766e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </article>
      </div>
    </section>
  )
}
