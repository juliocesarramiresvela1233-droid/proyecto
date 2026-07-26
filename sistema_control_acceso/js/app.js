function renderSatisfaccion() {
  contentArea.innerHTML = `
    <section class="panel">
      <div class="panel-title">
        <h2>Encuesta de satisfacción</h2>
        <span>Ayúdanos a mejorar la aplicación del IPIC</span>
      </div>

      <form class="form-grid" onsubmit="enviarEncuesta(event)">

        <label>¿Qué tan fácil fue navegar por la aplicación?</label>

        <select id="facilidad" required>
          <option value="">Selecciona una opción</option>
          <option>Muy fácil</option>
          <option>Fácil</option>
          <option>Regular</option>
          <option>Difícil</option>
          <option>Muy difícil</option>
        </select>

        <label>¿Qué tan satisfecho estás con la aplicación?</label>

        <select id="satisfaccionGeneral" required>
          <option value="">Selecciona una opción</option>
          <option>Muy satisfecho</option>
          <option>Satisfecho</option>
          <option>Neutral</option>
          <option>Insatisfecho</option>
          <option>Muy insatisfecho</option>
        </select>

        <textarea
          id="comentarios"
          placeholder="Escribe alguna sugerencia o comentario..."
          rows="5"
        ></textarea>

        <button class="btn" type="submit">
          Enviar evaluación
        </button>

      </form>

      <div id="mensajeEncuesta"></div>
    </section>
  `;
}

function enviarEncuesta(event) {
  event.preventDefault();

  const facilidad = document.getElementById("facilidad").value;
  const satisfaccion = document.getElementById("satisfaccionGeneral").value;
  const comentarios = document.getElementById("comentarios").value;

  console.log({
    facilidad,
    satisfaccion,
    comentarios
  });

  document.getElementById("mensajeEncuesta").innerHTML = `
    <p style="color:green; margin-top:20px;">
      ¡Gracias por tu opinión! Tu evaluación ayudará a mejorar la aplicación del IPIC.
    </p>
  `;

  event.target.reset();
}