export default function AjustesView() {
  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Ajustes</h2>
          <p>Configuracion de notificaciones, seguridad y preferencias de cuenta</p>
        </div>
      </header>

      <div className="perfil-grid">
        <article className="perfil-item">
          <span>Notificaciones</span>
          <strong>Activadas</strong>
        </article>
        <article className="perfil-item">
          <span>Autenticacion en dos pasos</span>
          <strong>Habilitada</strong>
        </article>
        <article className="perfil-item">
          <span>Moneda principal</span>
          <strong>PEN (S/)</strong>
        </article>
        <article className="perfil-item">
          <span>Idioma</span>
          <strong>Espanol</strong>
        </article>
      </div>
    </section>
  )
}
