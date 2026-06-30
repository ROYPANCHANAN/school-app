import React, {useState} from 'react';
import { Container, Card, Form, Row, Col, Button} from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";

export const Service = () => {
    const [ formData, setFormData] = useState({
        name: '',
        dob: '',
        gender: '',
        class: '',
        address: '',
        phone: '',
        email: ''
    });

        const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        alert("Form Submitted!");
    };

    return (
        <section id='service'>
            <Container fluid style={{height:'1000px',backgroundImage:'url(img/c.avif)',backgroundSize:'cover',backgroundPosition:'center',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>Enrollment Your ChildToday</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> Enrollment</p>
            </Container>
            <Container className="mt-4" style={{height:'800px'}}>
                <Card className="shadow p-4">
                    <h3 className="text-center mb-4">School Admission Form</h3>
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Date of Birth</Form.Label>
                                    <Form.Control 
                                    type="date" 
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    required
                                    />
                                </Form.Group>
                            </Col>
                        </Row> 
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Gender</Form.Label>
                                    <Form.Select 
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    >
                                    <option>Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Class Applying For</Form.Label>
                                    <Form.Select 
                                    name="class"
                                    value={formData.class}
                                    onChange={handleChange}
                                    >
                                    <option>Select Class</option>
                                    <option>Nursery</option>
                                    <option>KG</option>
                                    <option>1</option>
                                    <option>2</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Father's Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Mother's Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control 
                            as="textarea" 
                            rows={2}
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control 
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    />
                                </Form.Group>
                                </Col>
                                <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control 
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Upload Birth Certificate</Form.Label>
                            <Form.Control type="file" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Upload Recent Photo</Form.Label>
                            <Form.Control type="file" />
                        </Form.Group>
                        <div className="text-center">
                            <Button variant="primary" type="submit">
                            Submit Application
                            </Button>
                        </div>
                    </Form>
                </Card>
            </Container>
        </section>
    );
}

export default Service;