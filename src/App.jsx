import Header from './components/Header.jsx';
import Chat from './components/Chat.jsx';
import Actions from './components/Actions.jsx';
import Summary from './components/Summary.jsx';
import HowItsMade from './components/HowItsMade.jsx';
import Contact from './components/Contact.jsx';
import { profile } from './profile.js';

// Celular: una columna en este orden.
// Computador: el chat queda a la izquierda (fijo al hacer scroll) y el resto a la derecha.
// El orden y las columnas se definen en App.css con grid-template-areas.
export default function App() {
  return (
    <main className="page">
      <div className="layout">
        <Header />
        <div className="area-chat">
          <Chat />
        </div>
        <Actions />
        <Summary />
        <HowItsMade />
        <Contact />
        <footer className="footer area-footer">
          © {new Date().getFullYear()} {profile.name}. Hecho con React, Node.js y Vercel.
        </footer>
      </div>
    </main>
  );
}
