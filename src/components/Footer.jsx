import logo1 from "../img/logo1.png";
import logo2 from "../img/logo2.jpeg";
import logo3 from "../img/logo3.png";
import logo4 from "../img/logo4.png";
import logo5 from "../img/logo5.jpeg";

const partners = [
  { name: "HubSpot", image: logo1, className: "partner-logo--hubspot" },
  { name: "Dropbox", image: logo2, className: "partner-logo--dropbox" },
  { name: "Square", image: logo3, className: "partner-logo--square" },
  { name: "Intercom", image: logo4, className: "partner-logo--intercom" },
  { name: "Grammarly", image: logo5, className: "partner-logo--grammarly" },
];

function Footer() {
  return (
    <footer className="site-footer" aria-label="Partner companies">
      <div className="partner-strip">
        <p className="footer-text">
          More than 100+
          <br />
          companies partner
        </p>

        <div className="footer-logos">
          {partners.map((partner) => (
            <div className="partner-logo-frame" key={partner.name}>
              <img
                className={`partner-logo ${partner.className}`}
                src={partner.image}
                alt={partner.name}
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;