import { Link } from 'react-router-dom'
import { Activity, ExternalLink } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Activity className="h-6 w-6 text-primary" />
              <span className="text-lg font-heading font-bold text-white">
                Cancer Detection System
              </span>
            </div>
            <p className="text-sm mb-4 max-w-md">
              Advanced AI-powered medical imaging system for skin and lung cancer detection.
              This is a research demonstration tool and is not intended for clinical diagnosis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/select" className="hover:text-primary transition-colors">
                  Detection
                </Link>
              </li>
              <li>
                <Link to="/methodology" className="hover:text-primary transition-colors">
                  Methodology
                </Link>
              </li>
              <li>
                <Link to="/performance" className="hover:text-primary transition-colors">
                  Performance
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/disclaimer" className="hover:text-primary transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary transition-colors flex items-center space-x-1"
                >
                  <span>Research Papers</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary transition-colors flex items-center space-x-1"
                >
                  <span>Dataset Information</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            © {new Date().getFullYear()} Cancer Detection System. Research demonstration only.
            Not for clinical use.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

