export default function MovimientosView({ movimientos, balance }) {
  return (
    <section className="card">
      <header className="card-header">
        <div>
          <h2>Movimientos bancarios</h2>
          <p>Actualizacion automatica de transacciones recientes</p>
        </div>
        <span className={`balance ${balance >= 0 ? 'positivo' : 'negativo'}`}>
          Balance: S/ {balance.toFixed(2)}
        </span>
      </header>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Concepto</th>
              <th>Categoria</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id}>
                <td>{m.fecha}</td>
                <td>{m.concepto}</td>
                <td>{m.categoria}</td>
                <td className={m.monto >= 0 ? 'positivo' : 'negativo'}>
                  {m.monto >= 0 ? '+' : '-'}S/ {Math.abs(m.monto).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
