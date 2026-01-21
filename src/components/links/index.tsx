import { Link } from "react-router-dom";

interface LinksProps {
  closeMenu: () => void;
}

const Links = ({ closeMenu }: LinksProps) => {
  return (
    <nav className="flex flex-col items-center gap-6 py-8 bg-white border-t">
      <Link to="/" onClick={closeMenu} className="text-lg font-medium text-gray-700">
        Home
      </Link>
      <Link to="/benefits" onClick={closeMenu} className="text-lg font-medium text-gray-700">
        Benefits
      </Link>
      <Link to="/our" onClick={closeMenu} className="text-lg font-medium text-gray-700">
        Our Classes
      </Link>
      <Link to="/contact" onClick={closeMenu} className="text-lg font-medium text-gray-700">
        Contact Us
      </Link>
    </nav>
  );
};

export default Links;
