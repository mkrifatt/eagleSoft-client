import {Navbar,Nav,Container} from 'react-bootstrap';
import {Link} from 'react-router-dom';
import './NavBar.css';
export default function NavBar(){return <Navbar style={{backgroundColor:'#d9f6f6'}} expand="lg"><Container>
<Navbar.Brand as={Link} to="/">EagleSoft IT Solution</Navbar.Brand><Navbar.Toggle aria-controls="eagle-nav"/>
<Navbar.Collapse id="eagle-nav"><Nav className="ml-auto"><Nav.Link as={Link} to="/">Home</Nav.Link><Nav.Link href="/#services">Services</Nav.Link><Nav.Link as={Link} to="/bookings">My demo bookings</Nav.Link></Nav></Navbar.Collapse></Container></Navbar>}
