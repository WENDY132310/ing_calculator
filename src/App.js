import React, { useState } from 'react';
import './App.css'; // Puedes agregar estilos CSS si quieres

function App() {
  const [temaSeleccionado, setTemaSeleccionado] = useState(null);
  const [inputs, setInputs] = useState({});
  const [resultado, setResultado] = useState('');

  const temas = [
    'Reparto Proporcional Directo Compuesto',
    'Reparto Proporcional Directo Inverso Compuesto',
    'Reparto Proporcional Mixto',
    'Interés Simple',
    'Descuento Bancario',
    'Interés Compuesto',
    'Cambio de Tasa Efectiva a Nominal',
    'Valor Presente',
    'Interés (General)',
    'Tasa Ordinaria o Vencida',
    'Tasa Anticipada',
    'Valor Futuro',
    'Anualidad Anticipada',
  ];

  const handleInputChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: parseFloat(e.target.value) || 0 });
  };

  const calcular = () => {
    const { capital, tasa, tiempo, frecuencia, vf, vp, pago } = inputs;
    let res = '';

    switch (temaSeleccionado) {
      case 'Reparto Proporcional Directo Compuesto':
        const n = tiempo * frecuencia;
        const r = tasa / frecuencia;
        const pagoDirecto = capital * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        res = `Pago proporcional: ${pagoDirecto.toFixed(2)}\n\nTabla de amortización:\n`;
        let saldo = capital;
        for (let i = 0; i < n; i++) {
          const interes = saldo * r;
          const principal = pagoDirecto - interes;
          saldo -= principal;
          res += `Período ${i + 1}: Interés ${interes.toFixed(2)}, Principal ${principal.toFixed(2)}, Saldo ${saldo.toFixed(2)}\n`;
        }
        break;
      case 'Reparto Proporcional Directo Inverso Compuesto':
        // Similar a directo, pero con pagos crecientes
        const nInv = tiempo * frecuencia;
        const rInv = tasa / frecuencia;
        const factor = Math.pow(1 + rInv, nInv) - 1;
        const pagoBase = capital * rInv / factor;
        res = 'Pagos crecientes (inverso):\n';
        let saldoInv = capital;
        for (let i = 0; i < nInv; i++) {
          const pagoInv = pagoBase * (i + 1);
          const interesInv = saldoInv * rInv;
          const principalInv = pagoInv - interesInv;
          saldoInv -= principalInv;
          res += `Período ${i + 1}: Pago ${pagoInv.toFixed(2)}, Interés ${interesInv.toFixed(2)}, Principal ${principalInv.toFixed(2)}, Saldo ${saldoInv.toFixed(2)}\n`;
        }
        break;
      case 'Reparto Proporcional Mixto':
        const nMix = tiempo * frecuencia;
        const rMix = tasa / frecuencia;
        const pagoMix = capital * (rMix * Math.pow(1 + rMix, nMix)) / (Math.pow(1 + rMix, nMix) - 1);
        res = `Pago mixto aproximado: ${pagoMix.toFixed(2)} (ajusta lógica según necesidad)`;
        break;
      case 'Interés Simple':
        const interesSimple = capital * tasa * tiempo;
        const totalSimple = capital + interesSimple;
        res = `Interés: ${interesSimple.toFixed(2)}, Total: ${totalSimple.toFixed(2)}`;
        break;
      case 'Descuento Bancario':
        const descuento = capital * tasa * tiempo;
        const valorNeto = capital - descuento;
        res = `Descuento: ${descuento.toFixed(2)}, Valor neto: ${valorNeto.toFixed(2)}`;
        break;
      case 'Interés Compuesto':
        const nComp = tiempo * frecuencia;
        const rComp = tasa / frecuencia;
        const totalComp = capital * Math.pow(1 + rComp, nComp);
        const interesComp = totalComp - capital;
        res = `Interés compuesto: ${interesComp.toFixed(2)}, Total: ${totalComp.toFixed(2)}`;
        break;
      case 'Cambio de Tasa Efectiva a Nominal':
        const tasaNominal = ((1 + tasa) ** (1 / frecuencia) - 1) * frecuencia;
        res = `Tasa nominal: ${tasaNominal.toFixed(4)}`;
        break;
      case 'Valor Presente':
        const nVp = tiempo * frecuencia;
        const rVp = tasa / frecuencia;
        const vp = vf / Math.pow(1 + rVp, nVp);
        res = `Valor presente: ${vp.toFixed(2)}`;
        break;
      case 'Interés (General)':
        res = 'Usa Interés Compuesto para cálculos generales.';
        break;
      case 'Tasa Ordinaria o Vencida':
        res = `Tasa ordinaria/vencida: ${tasa.toFixed(4)} (se paga al final)`;
        break;
      case 'Tasa Anticipada':
        res = `Tasa anticipada: ${tasa.toFixed(4)} (se paga al inicio)`;
        break;
      case 'Valor Futuro':
        const nVf = tiempo * frecuencia;
        const rVf = tasa / frecuencia;
        const vfCalc = vp * Math.pow(1 + rVf, nVf);
        res = `Valor futuro: ${vfCalc.toFixed(2)}`;
        break;
      case 'Anualidad Anticipada':
        const nAnt = tiempo * frecuencia;
        const rAnt = tasa / frecuencia;
        const vpAnt = pago * ((1 + rAnt) * (Math.pow(1 + rAnt, nAnt) - 1) / rAnt) / (1 + rAnt);
        const vfAnt = vpAnt * Math.pow(1 + rAnt, nAnt);
        res = `Valor presente: ${vpAnt.toFixed(2)}, Valor futuro: ${vfAnt.toFixed(2)}`;
        break;
      default:
        res = 'Selecciona un tema válido.';
    }
    setResultado(res);
  };

  const renderFormulario = () => {
    const campos = {
      'Reparto Proporcional Directo Compuesto': ['capital', 'tasa', 'tiempo', 'frecuencia'],
      'Reparto Proporcional Directo Inverso Compuesto': ['capital', 'tasa', 'tiempo', 'frecuencia'],
      'Reparto Proporcional Mixto': ['capital', 'tasa', 'tiempo', 'frecuencia'],
      'Interés Simple': ['capital', 'tasa', 'tiempo'],
      'Descuento Bancario': ['capital', 'tasa', 'tiempo'],
      'Interés Compuesto': ['capital', 'tasa', 'tiempo', 'frecuencia'],
      'Cambio de Tasa Efectiva a Nominal': ['tasa', 'frecuencia'],
      'Valor Presente': ['vf', 'tasa', 'tiempo', 'frecuencia'],
      'Interés (General)': [],
      'Tasa Ordinaria o Vencida': ['tasa'],
      'Tasa Anticipada': ['tasa'],
      'Valor Futuro': ['vp', 'tasa', 'tiempo', 'frecuencia'],
      'Anualidad Anticipada': ['pago', 'tasa', 'tiempo', 'frecuencia'],
    };

    return (
      <div>
        <h2>{temaSeleccionado}</h2>
        {campos[temaSeleccionado]?.map((campo) => (
          <div key={campo}>
            <label>{campo.charAt(0).toUpperCase() + campo.slice(1)}: </label>
            <input type="number" name={campo} onChange={handleInputChange} />
          </div>
        ))}
        <button onClick={calcular}>Calcular</button>
        <pre>{resultado}</pre>
      </div>
    );
  };

  return (
    <div className="App">
      <h1>Programa de Ingeniería Económica</h1>
      {!temaSeleccionado ? (
        <div>
          <h2>Selecciona un tema:</h2>
          {temas.map((tema) => (
            <button key={tema} onClick={() => setTemaSeleccionado(tema)}>
              {tema}
            </button>
          ))}
        </div>
      ) : (
        <div>
          {renderFormulario()}
          <button onClick={() => setTemaSeleccionado(null)}>Volver al menú</button>
        </div>
      )}
    </div>
  );
}

export default App;

