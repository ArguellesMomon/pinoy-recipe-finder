import { NavLink } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import { Container } from "./ui/Container";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring-inverted ${
    isActive ? "bg-paper text-leaf-dark" : "text-paper/85 hover:bg-white/10"
  }`;

export default function Header() {
  const { favorites } = useFavorites();

  return (
    <header className="sticky top-0 z-40 bg-leaf">
      <Container className="flex h-16 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-paper">
          <span className="font-display text-2xl leading-none">
            Lutong Bahay
          </span>
        </NavLink>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass}>
            Favorites
            {favorites.length > 0 && (
              <span className="ml-1.5 rounded-full bg-annatto px-1.5 py-0.5 text-xs text-white">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </nav>
      </Container>
    </header>
  );
}
