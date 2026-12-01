import {BrowserRouter, Route, Routes, Link} from 'react-router-dom';

function Menu() {
  return (
    <nav className="menu">
      <Link to="/">Inicio</Link>
      <Link to="/pagina2">Página 2</Link>
      <Link to="/pagina3">Página 3</Link>
      <Link to="/pagina4">Página 4</Link>
    </nav>
  );
}

export default Menu;