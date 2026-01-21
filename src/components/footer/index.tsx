import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* LEFT - LOGO & TEXT */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center">
            <img src="/src/assets/Logo.png" alt="Logo" className="h-8 w-auto" />
          </Link>

          <p className="text-sm leading-relaxed text-gray-400">
            Lorem vitae ut augue auctor faucibus eget eget ut libero. Elementum purus et arcu massa dictum condimentum.
            Augue scelerisque iaculis orci ut habitant laoreet. Iaculis tristique.
          </p>

          <p className="text-sm text-gray-500">
            © Evogym. All Rights Reserved.
          </p>
        </div>

        {/* CENTER - LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Links</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Massa orci senectus</li>
            <li className="hover:text-white cursor-pointer">Et gravida id et etiam</li>
            <li className="hover:text-white cursor-pointer">Ullamcorper vivamus</li>
          </ul>
        </div>

        {/* RIGHT - CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <p className="text-sm text-gray-400 mb-2">
            Tempus metus mattis risus volutpat egestas.
          </p>
          <p className="text-sm text-gray-300 font-medium">
            (333) 425-6825
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
