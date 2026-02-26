import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/projects">Projects</Link> {/* Keep Projects page link */}
      <Link to="/projectsreview">Projects Review</Link> {/* Add ProjectsReview link */}
      <Link to="/contact">Contact</Link>
      <Link to="/testimonials">Testimonials</Link>
    </nav>
  );
}

export default Navbar;