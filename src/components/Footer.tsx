import Socials from './Socials';
export default function Footer() {
  return (
    <footer className="wrap">
      © {new Date().getFullYear()} Esraa Mosad
      <Socials />
      <a href="#home">Back to top</a>
    </footer>
  );
}
