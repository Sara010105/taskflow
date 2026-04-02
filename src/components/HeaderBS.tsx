import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { List } from 'react-bootstrap-icons';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout?: () => void;
}

export default function HeaderBootstrap({
  title,
  onMenuClick,
  userName,
  onLogout
}: HeaderProps) {
  return (
    <Navbar style={{ backgroundColor: '#1B8C3E' }} variant="dark" expand="lg">
      <Container>
        {/* Bouton menu */}
        <Button variant="outline-light" onClick={onMenuClick} className="me-2">
          <List />
        </Button>

        {/* Titre */}
        <Navbar.Brand className="fw-bold">{title}</Navbar.Brand>

        {/* Partie droite */}
        <Nav className="ms-auto d-flex align-items-center gap-2">
        {userName && <span className="text-white">{userName}</span>}

        {onLogout && (
            <Button
            variant="outline-light"
              onClick={onLogout}
              style={{ borderColor: 'rgba(255,255,255,0.3)' }}
            >
              Déconnexion
            </Button>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}