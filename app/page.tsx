'use client'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🐕 Shampoo para Perros</h1>
          <p>El cuidado natural que tu mejor amigo se merece</p>
          <a href="#comprar" className="cta-button">Comprar Ahora</a>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>¿Por qué elegir nuestro shampoo?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3>100% Natural</h3>
              <p>Formulado con ingredientes naturales y suaves que respetan la piel sensible de tu perro.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💧</div>
              <h3>Hidratación Profunda</h3>
              <p>Nutre y fortalece el pelaje, dejándolo suave, brillante y saludable.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Sin Químicos Agresivos</h3>
              <p>Libre de sulfatos, parabenos y otros químicos que pueden irritar la piel.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌸</div>
              <h3>Aroma Fresco</h3>
              <p>Fragancia suave y agradable que dura días sin ser abrumadora.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Protección Completa</h3>
              <p>Ayuda a prevenir picaduras y mantiene la piel saludable durante todo el año.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💚</div>
              <h3>Eco-Friendly</h3>
              <p>Envase reciclable y fórmula biodegradable, cuidando el planeta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2>Beneficios para tu perro</h2>
              <ul className="benefits-list">
                <li>Pelaje más suave y brillante</li>
                <li>Piel hidratada y protegida</li>
                <li>Reduce el picor y la irritación</li>
                <li>Fácil de aplicar y enjuagar</li>
                <li>Adecuado para todas las razas</li>
                <li>Ideal para uso frecuente</li>
              </ul>
            </div>
            <div className="benefits-visual">
              <div className="dog-emoji">🐶</div>
              <h3>¡Tu perro te lo agradecerá!</h3>
              <p>Un producto creado con amor pensando en el bienestar de tu mascota.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="comprar">
        <div className="container">
          <h2>¡No esperes más!</h2>
          <p>Dale a tu perro el cuidado que se merece</p>
          <a href="#contacto" className="cta-button">Comprar Ahora</a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section" id="contacto">
        <div className="container">
          <h2>📧 Contáctanos</h2>
          <p className="contact-subtitle">¿Tienes preguntas? Estamos aquí para ayudarte</p>
          <form className="contact-form" onSubmit={(e) => {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            (e.target as HTMLFormElement).reset();
          }}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  placeholder="Tu nombre"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="tu@email.com"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  placeholder="(opcional)"
                />
              </div>
              <div className="form-group">
                <label htmlFor="asunto">Asunto</label>
                <select id="asunto" name="asunto">
                  <option value="">Selecciona un asunto</option>
                  <option value="consulta">Consulta sobre el producto</option>
                  <option value="compra">Información de compra</option>
                  <option value="soporte">Soporte técnico</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                rows={6}
                placeholder="Escribe tu mensaje aquí..."
              ></textarea>
            </div>
            <button type="submit" className="submit-button">
              Enviar Mensaje ✉️
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Shampoo para Perros. Todos los derechos reservados.</p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem', opacity: 0.8 }}>
            Creado con ❤️ para el cuidado de tu mejor amigo
          </p>
        </div>
      </footer>
    </main>
  )
}
