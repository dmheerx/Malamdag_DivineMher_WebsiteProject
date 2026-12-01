import { FaUtensils } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <FaUtensils />
        <span>
          Lasa sa Leyte
        </span>
      </div>

      <p>Tikman ang lasa ng Leyte.</p>

            <div className="footer-bottom">
        <p>
          &copy; 2026 Lasa sa Leyte.
          All rights reserved.
        </p>

        <p>
          <a
            href="https://www.tourism.gov.ph/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more about Philippine tourism
          </a>
          <span aria-hidden="true"> · </span>
          <a
            href="https://leyteprovince.gov.ph/about-us/"
            target="_blank"
            rel="noopener noreferrer"
          >
            About Leyte
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;