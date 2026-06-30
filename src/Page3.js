
import React from 'react';
import { Container,  Card, ListGroup, Badge,  Row, Col,  Button   } from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import './notice.css';

export const Page3 = () => {
    
    const notices = [
        {
            title: 'Anual Sports Day',
            date: '2026 - 01 26',
            status: 'New'
        },
        {
            title: 'Parent-Teacher Meeting',
            date: '2026 - 02 15',
            status: 'Updated'
        },
        {
            title: 'Holiday Notice',
            date: '23 January 2026 Netaji BirthDay',
            status: 'New'
        },
        {
            title: "Exam Schedule Published",
            date: "06 April 2026",
            status: "Updated"
        },
        {  title: 'Admission Open for 2026 - 2027', 
            date: '15 August 2026',
            status: 'New'
        }
    ];

     

    return (
        <section id='Page3'>
            <Container fluid className='Page 1' style={{height:'1000px',backgroundImage:'url(img/c.avif)',backgroundSize:'cover',backgroundPosition:'center',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>Notice & Blog</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> Notice & Blog</p>
            </Container>
            <Container className='mt-4'>
                <Row>
                    <Col md={12}>
                        <Card className="shadow mt-4">
                            <Card.Header className="bg-primary text-white text-center" style={{fontSize:'25px'}}>
                                📢 School Notice Board
                            </Card.Header>

                            <ListGroup variant="flush">
                                {notices.map((notice, index) => (
                                <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                                    <div>
                                    <strong>{notice.title}</strong>
                                    <br />
                                    <small className="text-muted">{notice.date}</small>
                                    </div>

                                    <Badge bg={
                                    notice.status === "New" ? "success" :
                                    notice.status === "Important" ? "danger" :
                                    "secondary"
                                    }>
                                    {notice.status}
                                    </Badge>
                                </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
            </Container>
             <Container className="my-5">
                <h2 className="text-center text-primary mb-4">
                    🌈 Kids School Blog
                </h2>
                <Row>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news1.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Fun Learning Activities</Card.Title>
                                <Card.Text>Kids enjoyed fun math games and storytelling sessions.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news2.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Sports Day</Card.Title>
                                <Card.Text>
                                    A day full of energy, games, and excitement with various athletic events.
                                </Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news3.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Drawing Competition</Card.Title>
                                <Card.Text>Students showed creativity with colors and imagination.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                </Row>
            </Container>
            <Container className="my-5">
                <Row>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news12.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>How to Prepare Your Child for Preschool</Card.Title>
                                <Card.Text>Kids enjoyed fun math games and storytelling sessions.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news11.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>10 Fun Ways Kids Learn Through Play</Card.Title>
                                <Card.Text>
                                    A day full of energy, games, and excitement with various athletic events.
                                </Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news13.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Why Routine Matters in Kindergarten Life</Card.Title>
                                <Card.Text>Students showed creativity with colors and imagination.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                </Row>
            </Container>
            <Container className="my-5">
                <Row>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news14.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Helping Shy Kids Make Friends at School</Card.Title>
                                <Card.Text>Kids enjoyed fun math games and storytelling sessions.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news15.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Building Confidence in Young Children</Card.Title>
                                <Card.Text>
                                    A day full of energy, games, and excitement with various athletic events.
                                </Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                   <Col md={4}>
                        <Card className='shadow-lg border-0 rounded-4 blog-card'>
                            <Card.Header variant='top'>
                                <img src='img/news16.jpg' alt="Blog Post" className='rounded-4' style={{height:'300px',width:'100%'}} />
                            </Card.Header>
                            <Card.Body className="text-center">
                                <Card.Title>Helping Shy Kids Make Friends at School</Card.Title>
                                <Card.Text>Students showed creativity with colors and imagination.</Card.Text>
                                <Button variant="warning">Read More</Button>
                            </Card.Body>
                        </Card>
                   </Col>
                </Row>
            </Container>
        </section>
    );
 }

 export default Page3;