import '../styles/footer.css';

type FooterProps = {
  supportEmail: string;
  copyrightName: string;
  templateNote: string;
};

function Footer({ supportEmail, copyrightName, templateNote }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <p>{templateNote}</p>
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
      </div>
      <p className="site-footer__copyright">
        © {currentYear} {copyrightName}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
