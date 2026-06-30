
import React, {useState} from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card} from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import "./style.css";


export const Page1 = () => {

    const facilities = [
    "📚 Library",
    "💻 Computer Lab",
    "⚽ Sports",
    "🚌 Transport"
    ];

    return (
        <section id='Page 1'>
            <Container fluid className='Page 1' style={{height:'1000px',backgroundImage:'url(img/c.avif)',backgroundSize:'cover',backgroundPosition:'center',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>Information Of Our School</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> Information</p>
            </Container>
            <Container className='mt-5'>
                <style type="text/css">
                    {`
                    .card {
                        background: linear-gradient(to right, #e3f2fd, #ffffff);
                        padding: 50px 0;
                        }
                    `}
                  </style>
                <Row  className="align-items-center mb-5">
                    <Col md={6}>
                        <img src='img/c2.avif' alt="School" className="img-fluid" fluid rounded/>
                    </Col>
                    <Col md={6}>
                       <h2>About Our School</h2>
                        <p>
                            Our school is committed to excellence in education, helping students
                            grow academically and personally in a safe environment.
                        </p>
                    </Col>
                </Row>
                 {/* Mission & Vision */}
                <Row className="mb-5">
                    <Col md={6}>
                    <Card className="custom-card">
                        <Card.Body>
                        <Card.Title>🎯 Mission</Card.Title>
                        <Card.Text>
                            To provide quality education and moral values.
                        </Card.Text>
                        </Card.Body>
                    </Card>
                    </Col>

                    <Col md={6}>
                    <Card className="custom-card">
                        <Card.Body>
                        <Card.Title>👁️ Vision</Card.Title>
                        <Card.Text>
                            To develop future leaders with knowledge and confidence.
                        </Card.Text>
                        </Card.Body>
                    </Card>
                    </Col>
                </Row>

                {/* Principal Message */}
                <Row className="mb-5 align-items-center">
                    <Col md={4}>
                    <img src="img/m2.avif" roundedCircle fluid style={{height:'300px',width:'300px'}}/>
                    </Col>
                    <Col md={8}>
                    <h3>Principal’s Message</h3>
                    <p>
                        Welcome to our school. We focus on discipline, creativity, and
                        innovation to shape students’ futures.
                    </p>
                    </Col>
                </Row>
                 {/* Facilities */}
                <Row className="text-center">
                    <h2 className='mb-4'>Our Facilities</h2>
                    <Col md={3}>
                    <div className="feature-box">📚 Library</div>
                    </Col>
                    <Col md={3}>
                    <div className="feature-box">💻 Computer Lab</div>
                    </Col>
                    <Col md={3}>
                    <div className="feature-box">⚽ Sports</div>
                    </Col>
                    <Col md={3}>
                    <div className="feature-box">🚌 Transport</div>
                    </Col>
                </Row>
                <Row className="text-center">
                {facilities.map((item, index) => (
                    <Col md={3} key={index}>
                    <div className="feature-box">{item}</div>
                    </Col>
                ))}
                </Row>
            </Container>
        </section>
    );
}

export default Page1;