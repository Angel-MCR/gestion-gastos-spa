import { Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import MovimientosView from './views/MovimientosView'
import GraficasView from './views/GraficasView'
import PerfilView from './views/PerfilView'
import AjustesView from './views/AjustesView'
import { ahorroSemanalBase, movimientosIniciales, perfilInicial } from './data/mockData'

const conceptos = [
  { concepto: 'Cafe', categoria: 'Alimentacion', monto: -4.5 },
  { concepto: 'Farmacia', categoria: 'Salud', monto: -12.3 },
  { concepto: 'Transferencia', categoria: 'Ingresos', monto: 250 },
  { concepto: 'Taxi', categoria: 'Movilidad', monto: -9.8 },
  { concepto: 'Pago servicio', categoria: 'Hogar', monto: -35.2 },
]

function fechaActual() {
  return new Date().toISOString().slice(0, 10)
}

export default function App() {
  const [movimientos, setMovimientos] = useState(movimientosIniciales)
  const [ahorroData, setAhorroData] = useState(ahorroSemanalBase)
  const [perfil, setPerfil] = useState(perfilInicial)

  useEffect(() => {
    const timer = setInterval(() => {
      const evento = conceptos[Math.floor(Math.random() * conceptos.length)]
      const nuevoMovimiento = {
        id: Date.now(),
        fecha: fechaActual(),
        concepto: evento.concepto,
        categoria: evento.categoria,
        monto: evento.monto,
      }

      setMovimientos((prev) => [nuevoMovimiento, ...prev].slice(0, 10))
      setAhorroData((prev) =>
        prev.map((item, idx) =>
          idx === prev.length - 1
            ? { ...item, ahorro: Math.max(50, item.ahorro + Math.round((Math.random() - 0.4) * 30)) }
            : item,
        ),
      )
      setPerfil((prev) => {
        const nuevoAhorro = Math.max(0, prev.ahorroActual + (evento.monto < 0 ? -evento.monto * 0.08 : evento.monto * 0.12))
        return { ...prev, ahorroActual: Number(nuevoAhorro.toFixed(2)) }
      })
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  const balance = useMemo(
    () => movimientos.reduce((acc, mov) => acc + mov.monto, 0),
    [movimientos],
  )

  const porcentaje = useMemo(() => {
    if (!perfil.objetivoAhorro) return 0
    return Math.min(100, Math.round((perfil.ahorroActual / perfil.objetivoAhorro) * 100))
  }, [perfil])

  return (
    <main className="layout">
      <Sidebar />
      <section className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/movimientos" replace />} />
          <Route
            path="/movimientos"
            element={<MovimientosView movimientos={movimientos} balance={balance} />}
          />
          <Route path="/graficas" element={<GraficasView ahorroData={ahorroData} />} />
          <Route path="/perfil" element={<PerfilView perfil={perfil} porcentaje={porcentaje} />} />
          <Route path="/ajustes" element={<AjustesView />} />
        </Routes>
      </section>
    </main>
  )
}
