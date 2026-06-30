
import React, {useState} from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import {  Form, Button, Container, Row, Col, Alert, Card  } from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import './contact.css';


export const Contact = () => {
   const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    if (!formData.subject) newErrors.subject = "Please select subject";
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
      console.log(formData);

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } else {
      setErrors(validationErrors);
    }
  };
 


    return (
        <section id='contact'>
            <Container fluid className='Page 1' style={{height:'1000px',backgroundImage:'url(img/c.avif)',backgroundSize:'cover',backgroundPosition:'center',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>Contact Us</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> Contact Us</p>
            </Container>
            <Container className='mt-5'>
                <Row className="justify-content-md-center">
                    <Col md={8}>
                        <Card className="shadow-lg p-4">
                            <h3 className="text-center mb-4">School Contact Form</h3>

                            {submitted && <Alert variant="success">Message Sent Successfully!</Alert>}

                            <Form onSubmit={handleSubmit}>
                            {/* Name */}
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                isInvalid={!!errors.name}
                                />
                                <Form.Control.Feedback type="invalid">
                                {errors.name}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Email */}
                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                isInvalid={!!errors.email}
                                />
                                <Form.Control.Feedback type="invalid">
                                {errors.email}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Phone */}
                            <Form.Group className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                type="text"
                                name="phone"
                                placeholder="Enter phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                isInvalid={!!errors.phone}
                                />
                                <Form.Control.Feedback type="invalid">
                                {errors.phone}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Subject */}
                            <Form.Group className="mb-3">
                                <Form.Label>Subject</Form.Label>
                                <Form.Select
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                isInvalid={!!errors.subject}
                                >
                                <option value="">Select Subject</option>
                                <option>Admission Inquiry</option>
                                <option>Complaint</option>
                                <option>General Question</option>
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                {errors.subject}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Message */}
                            <Form.Group className="mb-3">
                                <Form.Label>Message</Form.Label>
                                <Form.Control
                                as="textarea"
                                rows={4}
                                name="message"
                                placeholder="Write your message..."
                                value={formData.message}
                                onChange={handleChange}
                                isInvalid={!!errors.message}
                                />
                                <Form.Control.Feedback type="invalid">
                                {errors.message}
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Submit */}
                            <div className="text-center">
                                <Button variant="primary" type="submit">
                                Send Message
                                </Button>
                            </div>
                            </Form>
                        </Card>
                    </Col>
                     <Col md={4}>
                        <Card className="shadow-lg p-4">
                                <h3 className="text-center mb-4">🏫 School Address:-</h3>
                            <Card.Body>
                                <h6 className='mb-3'>⛳ 123 School Street, City, State 12345</h6>
                                <h6 className='mb-3'>📞 12312345</h6>
                                <h6 className='mb-3'>📧 info@school.edu</h6>
                            </Card.Body>
                        </Card>
                       
                     </Col>
                </Row>
            </Container>
            <Container className="mt-5">
                <Row>
                    <Col>
                       <h3 className="text-center mb-3">Our Location</h3>
                       <div style={{ width: "100%", height: "400px" }}>
                            <iframe
                                title="school-location"
                                src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK"
                                width="100%"
                                height="100%"
                                style={{ border: 0, borderRadius: "10px" }}
                                allowFullScreen=""
                                loading="lazy"
                                >
                            </iframe>
                       </div>
                    </Col>
                </Row>
            </Container>
        </section>
        
    );
}

export default Contact;