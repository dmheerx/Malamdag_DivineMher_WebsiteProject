import { FaUtensils } from 'react-icons/fa';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 style={{ color: '#ffffff' }}>
          Gutom?
          <span> Tara kain.</span>
          Hanap pagkain muna!
        </h1>

        <p className="hero-description">
          Tikman ang lasa ng Leyte. Browse native delicacies,
          pasalubong favorites, and traditional Leyte dishes —
          each with its own story and origin.
        </p>

        <div className="hero-buttons">
          <a href="#food" className="primary-button">
            <FaUtensils /> Explore Food
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;