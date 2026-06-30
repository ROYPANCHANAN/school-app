import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import './footer.css';



export const Footer = () => {
    return (
         <footer className="bg-dark text-light pt-4 mt-4">
      <Container>
        <Row>
          <Col md={3} className="mb-3">
              <img src='img/p15.jpg' style={{height:'100px',width:'100px',borderRadius:'100%'}}/>
              <p className='text-light'>PANCHANON ROY <br></br>Web Designer</p>
               <p className='text-light'>📞 +91 7908565574</p>
          </Col>
          {/* About School */}
          <Col md={3} className="mb-3">
            <h5>My School</h5>
            <p>
              Our school provides quality education with modern facilities and
              experienced teachers for a bright future.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3} className="mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/about" className="footer-link">About</a></li>
              <li><a href="/service" className="footer-link">Admissions</a></li>
              <li><a href="/page1" className="footer-link">School Information</a></li>
                <li><a href="/page2" className="footer-link">Gallery</a></li>
                <li><a href="/page3" className="footer-link">Notice & Blog</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3} className="mb-3">
            <h5>Contact Us</h5>
            <p>📍 Kolkata, West Bengal</p>
            <p>📞 +91 9876543210</p>
            <p>✉️ info@myschool.com</p>

            {/* Social Icons */}
            <div>
              <a href="https://facebook.com" className="social-icon"><FaFacebook /></a>
              <a href="https://instagram.com" className="social-icon"><FaInstagram /></a>
              <a href="https://youtube.com" className="social-icon"><FaYoutube /></a>
            </div>
          </Col>
        </Row>

        <hr className="bg-light" />

        <Row>
          <Col className="text-center pb-2">
            © 2026 My School &copy right @ 2026 by Panchanan Roy.
          </Col>
        </Row>
      </Container>
    </footer>   
    );
}

export default Footer;