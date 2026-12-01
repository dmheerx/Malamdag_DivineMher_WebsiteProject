
import ContactForm from '../components/ContactForm';

function About() {
  return (
    <section className="about-section">
      <h1>About Lasa sa Leyte</h1>

      <p
        style={{
          fontStyle: 'italic',
          color: 'var(--brand-primary)',
          marginBottom: '30px',
          fontWeight: 'bold'
        }}
      >
        "Ang pagkaon mao ang kalag sa atong kultura."
        <br />
        (Food is the soul of our culture.)
      </p>

      <p>
        Welcome to <b>Lasa sa Leyte</b>, a food discovery
        website dedicated to celebrating the rich culinary
        heritage of Leyte. From traditional delicacies to
        beloved local dishes, our website brings together
        the flavors, stories, and food traditions that make
        Leyte special.
      </p>

      <p>
        Whether you are a local who wants to rediscover
        familiar flavors or a visitor curious about Leyte's
        food culture, Lasa sa Leyte is here to help you
        explore. Discover local specialties, learn about
        their origins, and find out what makes each dish
        worth experiencing.
      </p>

      <h2>Our Purpose</h2>

      <p>
        Our purpose is to introduce and promote the diverse
        food culture of Leyte through an accessible and
        enjoyable digital platform. We aim to help people
        appreciate local delicacies, recognize their
        cultural significance, and discover the communities
        behind these special foods.
      </p>

      <hr />

      <h2>What You Can Discover</h2>

      <ul>
        <li>
          <b>Native Delicacies:</b> Traditional Filipino and Waray
          treats such as Binagol, Chocolate Moron, and other local kakanin.
          <ul>
            <li>Binagol (Dagami)</li>
            <li>Chocolate Moron (Leyte Province)</li>
            <li>Budbod (Baybay City)</li>
          </ul>
        </li>

        <li>
          <b>Local Snacks and Pasalubong:</b> Locally made snacks and
          specialty products from different municipalities of Leyte.
        </li>

        <li>
          <b>Traditional Dishes:</b> Savory local preparations that
          reflect the province's culinary traditions.
        </li>

        <li>
          <b>Desserts and Beverages:</b> Sweet treats and traditional
          drinks that are part of local food culture.
        </li>
      </ul>

      <h2>A Taste of Leyte</h2>

      <p style={{ marginBottom: '10px' }}>
        Every locality has something special to offer.
        Here are some foods and specialties associated
        with different places in Leyte:
      </p>

      <table className="stats-table">
        <thead>
          <tr>
            <th>Specialty</th>
            <th>Locality</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Binagol</td>
            <td>Dagami</td>
          </tr>

          <tr>
            <td>Roscas</td>
            <td>Barugo</td>
          </tr>

          <tr>
            <td>Inutok</td>
            <td>Carigara</td>
          </tr>

          <tr>
            <td>Kinarabu</td>
            <td>Palo</td>
          </tr>

          <tr>
            <td>Local Food Products</td>
            <td>Baybay City</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="2">
              <i>Five localities highlighted — and many more across Leyte.</i>
            </td>
          </tr>
        </tfoot>
      </table>

      <hr />
      
      <h2>Our Mission</h2>

      <p>
        We believe that food is more than just something
        we eat. It carries stories, traditions, and memories
        that connect people to their communities.
        Through Lasa sa Leyte, we hope to help preserve,
        appreciate, and share the flavors of Leyte with
        the next generation.
      </p>

      <ContactForm />
    </section>
  );
}

export default About;
