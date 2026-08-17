import React from 'react';

function AboutUs() {
  return (
    <div className="about-us">
      <div className="hero">
        <div className="hero-content">
          <h1>🌱 Paradise Nursery</h1>
          <h2>Tu tienda de plantas de interior</h2>
          <p>
            En <strong>Paradise Nursery</strong>, nos apasiona llevar la naturaleza a tu hogar. 
            Ofrecemos una selección cuidadosa de plantas de interior que no solo 
            embellecen tus espacios, sino que también mejoran tu bienestar.
          </p>
          <p>
            Nuestras plantas están cultivadas con amor y dedicación, asegurando 
            que cada una llegue a tu hogar en las mejores condiciones.
          </p>
          
          <div className="company-details">
            <h3>📋 Sobre nuestra empresa</h3>
            <p><strong>Nombre:</strong> Paradise Nursery</p>
            <p><strong>Fundación:</strong> 2020</p>
            <p><strong>Misión:</strong> Acercar la naturaleza a los hogares urbanos</p>
            <p><strong>Visión:</strong> Ser la tienda de plantas de referencia en América Latina</p>
            <p><strong>Ubicación:</strong> Bogotá, Colombia</p>
            <p><strong>Contacto:</strong> info@paradisenursery.com</p>
          </div>

          <div className="values">
            <h3>🌱 Nuestros valores</h3>
            <ul>
              <li>🌿 Calidad y cuidado en cada planta</li>
              <li>💚 Compromiso con el medio ambiente</li>
              <li>🌱 Asesoramiento personalizado</li>
              <li>🤝 Atención al cliente excepcional</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;