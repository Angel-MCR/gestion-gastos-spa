export default function PerfilView({ perfil, porcentaje }) {
  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Perfil de usuario</h2>
          <p>Resumen actualizado de objetivos y datos de cuenta</p>
        </div>
      </header>

      <div className="perfil-grid">
        <article className="perfil-item">
          <span>Nombre</span>
          <strong>{perfil.nombre}</strong>
        </article>
        <article className="perfil-item">
          <span>Correo</span>
          <strong>{perfil.correo}</strong>
        </article>
        <article className="perfil-item">
          <span>Plan</span>
          <strong>{perfil.plan}</strong>
        </article>
        <article className="perfil-item">
          <span>Objetivo de ahorro</span>
          <strong>S/ {perfil.objetivoAhorro.toFixed(2)}</strong>
        </article>
      </div>

      <div className="progress-block">
        <div className="progress-meta">
          <span>Ahorro actual: S/ {perfil.ahorroActual.toFixed(2)}</span>
          <span>{porcentaje}% completado</span>
        </div>
        <div className="progress-bar">
          <div className="progress-value" style={{ width: `${porcentaje}%` }} />
        </div>
      </div>
    </section>
  )
}
