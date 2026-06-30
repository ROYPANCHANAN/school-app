
import React, {useState } from 'react';
import {Container, Row, Col, Modal} from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import "./style.css";

export const Page2 = () => {

     const [show, setShow] = useState(false);
     const [selectedImg, setSelectedImg] = useState("");

    const handleShow = (img) => {
    setSelectedImg(img);
    setShow(true);
  };


    return (
        <section id='Page 1'>
            <Container fluid className='Page 1' style={{height:'1000px',backgroundImage:'url(img/c.avif)',backgroundSize:'cover',backgroundPosition:'center',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>School Gallery</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> Gallery</p>
            </Container>
            <Container className='mt-4'>
                <Row>
                    <Col md={3}   className="mb-3">
                        <img src='img/kc2.avif' thumbnail className="gallery-img" style={{height:'300px',width:'300px'}}/>
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img src='img/kc.avif' thumbnail className="gallery-img" style={{height:'300px',width:'300px'}} />
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img src='img/kc1.jpg' thumbnail className="gallery-img" style={{height:'300px',width:'300px'}} />
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img src='img/kc3.jpg' thumbnail className="gallery-img" style={{height:'300px',width:'300px'}} />
                    </Col>
                </Row>
            </Container>
            <Container className='mt-2'>
                <Row>
                    <Col md={3}   className="mb-3">
                        <img
                            src='img/c.avif'
                            thumbnail
                            onClick={() => handleShow('img/c.avif')}
                            className="gallery-img"
                            style={{height:'300px',width:'300px'}}
                        /> 
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img
                            src='img/c1.avif'
                            thumbnail
                            onClick={() => handleShow('img/c1.avif')}
                            className="gallery-img"

                            style={{height:'300px',width:'300px'}}
                        />
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img
                            src='img/c2.avif'
                            thumbnail
                            onClick={() => handleShow('img/c2.avif')}
                            className="gallery-img"
                            style={{height:'300px',width:'300px'}}
                        />
                    </Col>
                    <Col md={3}   className="mb-3">
                        <img
                            src='img/c3.avif'
                            thumbnail
                            onClick={() => handleShow('img/c3.avif')}
                            className="gallery-img"
                            style={{height:'300px',width:'300px'}}
                        />
                    </Col>
                </Row>
                <Modal show={show} onHide={() => setShow(false)} centered>
                    <Modal.Body>
                    <img src={selectedImg} fluid />
                    </Modal.Body>
                </Modal>
            </Container>

        </section>
    );
}

export default Page2;