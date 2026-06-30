
import React from 'react';
import { Container, Navbar, Nav, NavDropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';



export const NavigationBar = () => (
    <Navbar expand='lg' className='bg-dark text-center' data-bs-theme='dark'>
        <Container fluid className='ml-5'>
            <Navbar.Brand href='/'><img src='img/slogo1.png' alt='Logo' style={{height:'35px'}}/></Navbar.Brand>
            <Navbar.Toggle aria-controls='basic-navbar-nav'></Navbar.Toggle>
            <Navbar.Collapse id='basic-navbar-nav'>
                <Nav className='ml-auto'>
                    <Nav.Item>
                        <Nav.Link href='/' style={{fontSize:'17px',textDecoration:'none'}}>Home</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href='/about' style={{fontSize:'17px',textDecoration:'none'}}>About</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href='/Service' style={{fontSize:'17px',textDecoration:'none'}}>Admissions</Nav.Link>
                    </Nav.Item>

                     <NavDropdown title="Pages" id="collapsible-nav-dropdown">
                         <NavDropdown.Item href='/Page1'>School Information</NavDropdown.Item>
                         <NavDropdown.Item href='/Page2'>Gallery</NavDropdown.Item>
                         <NavDropdown.Item href='/Page3'>Notice & Blog</NavDropdown.Item>
                    </NavDropdown>
                    <Nav.Item>
                        <Nav.Link href='/contact'  style={{fontSize:'17px',textDecoration:'none'}}>Contact</Nav.Link>
                    </Nav.Item>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar> 
)

export default NavigationBar;