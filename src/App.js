import { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import base from './base.jpg';
import { FaMoneyBillWave, FaCreditCard } from "react-icons/fa"; // íconos

function App() {
  const [activePage, setActivePage] = useState("inicio"); // controla qué se muestra
    const [accion, setAccion] = useState(null);
    const [zonaSegura, setZonaSegura] = useState(true);
    const [mostrarMensaje, setMostrarMensaje] = useState(false);
    const [mensajeZona, setMensajeZona] = useState('');

  const handleDepositar = () => {
    if(zonaSegura){
      setAccion("depositar");    
      seccionCritica('depositar')    
    }else
      setMensajeZona('No sea impaciente su transacción se esta demorando un poco por que se esta ejecutando de forma segura.');  
    
  };

  const handleRetirar = () => {
    if(zonaSegura){
      setAccion("retirar");
      seccionCritica('retirar')
    }
    else
      setMensajeZona('No sea impaciente su transacción se esta demorando un poco por que se esta ejecutando de forma segura.');
  };

  const seccionCritica = async (value) => {
    if(zonaSegura){
      setZonaSegura(false);
      setMostrarMensaje(true);
      setMensajeZona(value === 'depositar' ? 'Se esta Depositando su Dinerito.......' : 'Se esta Retirando su Dinerito.......');
      await new Promise(resolve => setTimeout(resolve, 10200))
      setMensajeZona('Transacción Finalizada.......');
      setZonaSegura(true)
      setAccion(null)
    }
    else{
      setMensajeZona('No sea impaciente su transacción se esta demorando un poco por que se esta ejecutando de forma segura.');
    }
  }

  return (
    <div className="App">      
      {/* Barra de navegación */}
      <header className="navbar">
        <div className="logo">Monitores</div>
        <img src={logo} className="App-logo" alt="logo" />
        <nav>
          <ul>
            <li><a href="#" onClick={() => setActivePage("inicio")}>Inicio</a></li>
            <li><a href="#" onClick={() => setActivePage("ejemplo")}>Ejemplo</a></li>
          </ul>
        </nav>
      </header>

      {/* Contenido dinámico */}
      {activePage === "inicio" && (
        <>
          <section className="hero">
            <div className="hero-text">
              <h1>Sección Critica</h1>
              <p>La Sección Crítica es la parte del código de un proceso donde se accede a recursos compartidos (variables, archivos, memoria, etc.).</p>
              <p style={{padding: 0}}>La idea fundamental es: Garantizar que cuando un proceso esté ejecutando su sección crítica, ningún otro proceso puede estar ejecutando la suya. Es decir, deben ejecutarse de forma mutuamente excluyente.</p>
            </div>
          </section>

          <section className="content">
            <div className="text left">
              <h2>Cooperación por Compartición</h2>
              <p>Imagina que tienes dos procesos (o hilos), Proceso A y Proceso B. Ambos necesitan leer y modificar una variable global compartida, por ejemplo, el saldo de una cuenta bancaria (saldo = 100).</p>
              <li>El Proceso A quiere retirar 10: Lee saldo (100), calcula 100 - 10, y escribe 90.</li>
              <li>El Proceso B quiere depositar 50: Lee saldo (100), calcula 100 + 50, y escribe 150.</li>
            </div>
            <div className="image">
              <img src="https://images.unsplash.com/photo-1611605862651-c91b8778ce01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QVRNfGVufDB8fDB8fHww" alt="IA" />
            </div>
          </section>

          <section className="content reverse">
            <div className="text right">
              <h2>El Problema</h2>
              <p>Estas operaciones (Leer, Calcular, Escribir) no son atómicas (indivisibles). El planificador del sistema operativo puede interrumpir un proceso en cualquier momento. ¿Qué pasa si se intercalan?</p>
            </div>
            <div className="image">
              <img src="https://plus.unsplash.com/premium_photo-1681487448769-abc9e4fe337d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGluZXJvJTIwcm90b3xlbnwwfHwwfHx8MA%3D%3D" alt="VR" />
            </div>
          </section>

          <section className="content">
            <div>
              <h2>Escenario de interferencia</h2>
              <div style={{textAlign: 'left'}}>
                <li>Proceso A lee saldo (100).</li>
                <li>¡Interrupción! El planificador pausa el Proceso A y le da turno al Proceso B.</li>
                <li>Proceso B lee saldo (100), calcula 100 + 50 = 150 y escribe 150.</li>
                <li>Proceso B termina. El planificador reactiva el Proceso A.</li>
                <li>Proceso A, que ya había leído 100, prosigue con su cálculo: 100 - 10 = 90.</li>
                <li>Proceso A escribe 90 en saldo.</li>
                <p>Resultado final: saldo = 90. ¡El depósito de 50 del Proceso B se perdió! Esto es no confiable.</p>
              </div>
            </div>
            <div className="image">
              <img src="https://images.unsplash.com/photo-1515444029923-60569d238ec5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHN0b3B8ZW58MHx8MHx8fDA%3D" alt="5G" />
            </div>
          </section>

          <section className="content reverse">
            <div className="text right">
              <h2>Las bases de datos</h2>
              <div style={{textAlign: 'left'}}>
                <p>son el ejemplo perfecto y a gran escala de la aplicación de los conceptos de sección crítica y exclusión mutua.</p>
                <p>Cuando un proceso (o transacción) realiza una operación de INSERT, UPDATE o DELETE, la base de datos debe actuar sobre los mismos principios que acabamos de ver para garantizar la consistencia y confiabilidad de los datos.</p>
                <div style={{marginLeft: '15px'}}>
                  <p><li>Adquiere un Bloqueo (LOCK): Antes de modificar la fila con id=1, la transacción A solicita un bloqueo exclusivo (X Lock) sobre esa fila. Es como si dijera: "¡Oye, voy a modificar esto, nadie más puede leerlo ni escribirlo hasta que yo termine!". Este bloqueo exclusivo es el equivalente a hacer wait(S) en un semáforo inicializado en 1.</li></p>
                  <li>Procesa la Operación: La BD lee el valor actual del saldo (digamos, 500), calcula el nuevo valor (500 - 100 = 400) y prepara la escritura.</li>
                  <li>Intento de la Transacción B: Mientras la Transacción A aún no ha terminado (no ha hecho "commit"), la Transacción B intenta ejecutar su UPDATE en la misma fila. Solicita su propio bloqueo exclusivo.</li>
                  <li>Bloqueo y Espera: El motor de la BD ve que la fila ya tiene un bloqueo exclusivo de la Transacción A. En lugar de permitir la interferencia, bloquea (pausa) la Transacción B. La Transacción B se pone en estado de espera. Esto garantiza la Exclusión Mutua.</li>
                  <li>Commit y Liberación: La Transacción A termina y confirma sus cambios con un COMMIT. Al hacerlo, libera todos sus bloqueos. Es el equivalente a hacer signal(S) en el semáforo.</li>
                  <li>Continúa la Transacción B: Ahora que el recurso (la fila) está libre, la Transacción B puede adquirir el bloqueo exclusivo, leer el nuevo valor (400), calcular (400 + 200 = 600), escribir y hacer su propio COMMIT.</li>
                </div>
              </div>
            </div>
            <div className="image">
              <img src={base} alt="VR" />
            </div>
          </section>
        </>
      )}

      {activePage === "ejemplo" && (
        <>
          {/* Solo fondo gris de ejemplo */}
           <section className="content" style={{ height: "100vh", flexDirection: "column" }}>
              <h2 style={{ marginBottom: "20px" }}>Simulación Bancaria</h2>

              {/* Botones */}
              <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
                <button className="btn" onClick={handleDepositar}>
                  <FaMoneyBillWave style={{ marginRight: "8px" }} />
                  Depositar Q...
                </button>
                <button className="btn" onClick={handleRetirar}>
                  <FaCreditCard style={{ marginRight: "8px" }} />
                  Retirar Q...
                </button>
              </div>

              {mostrarMensaje && (
                <div style={{ marginTop: "15px", background: "rgba(0,0,0,0.6)", padding: "15px", borderRadius: "10px" }}>
                    <p>💡 {mensajeZona} 🏦</p>
                  </div>
              )}

              {/* Imagen dinámica */}
              {accion === "depositar" && (
                <div style={{ textAlign: "center" }}>
                  <img
                    src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnprNzBkcWFsZnNkcTA1MG9qbTZhNGdwZzBhMGFlbm80cGF2aXhhbyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/8dJz7MwFWJlS3QiRmD/giphy.webp"
                    alt="Depositar dinero"
                    style={{ maxWidth: "400px", borderRadius: "12px", boxShadow: "0px 4px 15px rgba(0,0,0,0.5)" }}
                  />
                  <div style={{ marginTop: "15px", background: "rgba(0,0,0,0.6)", padding: "15px", borderRadius: "10px" }}>
                    <p>💡 Cuando depositas, asegúrate que nadie más escriba al mismo tiempo en la cuenta. ¡La sección crítica protege tu dinero! 🏦</p>
                  </div>
                </div>
              )}

              {accion === "retirar" && (
                <div style={{ textAlign: "center" }}>
                  <img
                    src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExOW5qOWZjZ2J0ODFwZm42dXlucWl5Y3RrdzBqYmFmNWw5eTUxNmI3ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YqvxDP7hKf47qGWFT5/giphy.webp"
                    alt="Retirar dinero"
                    style={{ maxWidth: "400px", borderRadius: "12px", boxShadow: "0px 4px 15px rgba(0,0,0,0.5)" }}
                  />
                  <div style={{ marginTop: "15px", background: "rgba(0,0,0,0.6)", padding: "15px", borderRadius: "10px" }}>
                    <p>⚠️ Al retirar, imagina que dos personas intentan sacar dinero a la vez. ¡Ahí entra la exclusión mutua para evitar errores! 🏧</p>
                  </div>
                </div>
              )}
            </section>
            <section className="content" style={{ height: "100vh", flexDirection: "column" }}></section>
        </>
      )}
    </div>
  );
}

export default App;
