
import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, ProgressBar, Card} from 'react-bootstrap';
import { FaArrowRightLong } from "react-icons/fa6";
import { FaRegCircle } from "react-icons/fa";
 import { FaRegSquare } from "react-icons/fa6";
 import { TbGeometry } from "react-icons/tb";
 import { IoTriangleOutline } from "react-icons/io5";
 import { EmailShareButton, EmailIcon } from "react-share";
 import { FacebookShareButton, FacebookIcon } from "react-share";
 import { XShareButton, XIcon } from "react-share";
 import { WhatsappShareButton, WhatsappIcon } from "react-share";


export const About = () => {
    return (
        <section className='about'>
            <Container fluid style={{height:'1000px',backgroundImage:'url(img/kc1.jpg)',backgroundPosition:'center',backgroundSize:'cover',paddingTop:'400px'}}>
                <h1 style={{color:'white',textAlign:'center',fontSize:'75px',fontFamily:'cursive'}}>About Us</h1>
                <p style={{color:'white',textAlign:'center',fontSize:'20px',fontFamily:'cursive'}}>Home <FaArrowRightLong style={{color:'white'}}/> About Us</p>
            </Container>
            <br></br>
            <Container  style={{height:'900px'}}>
            <Row>
              <Col>
                <Container style={{height:'400px'}}>
                  <img src='img/choose1.png' alt='img' style={{rotate:'15deg'}} />
                </Container>
                <Container style={{height:'400px',marginTop:'-35px'}}>
                  <Row>
                    <Col>
                      <Container style={{width:'300px',marginLeft:'-30px'}}>
                        <img src='img/choose2.jpg' alt='img' />
                      </Container>
                    </Col>
                    <Col>
                      <Container style={{height:'300px',width:'300px',marginLeft:'-75px'}}>
                        <img src='img/choose3.png' alt='img' style={{rotate:'-15deg',marginleft:'-80px'}}/>
                      </Container>
                    </Col>
                  </Row>
                </Container>
              </Col>
              <Col>
              <br></br>
                <Container fluid style={{height:'820px'}}>
                  <Container style={{height:'50px',width:'200px',backgroundColor:'purple',borderRadius:'25px',float:'left'}}>
                    <h5 style={{color:'white',textAlign:'center',paddingTop:'10px'}}>Why Chooses Us</h5>
                  </Container>
                  <br></br>
                  <br></br>
                  <Container style={{height:'550px',marginTop:'15px'}}>
                     <TbGeometry style={{fontSize:'50px',color:'orange',float:'right'}}/>
                    <h2 style={{fontFamily:'cursive',fontWeight:'bold',fontSize:'45px'}}>Where Every Little Step Leads to Big Discoveries</h2>
                    <br></br>
                    <FaRegSquare style={{fontSize:'50px',color:'orange',marginRight:'30px'}}/>
                    <p style={{fontFamily:'cursive',fontSize:'18px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget
                       ultricies tincidunt, nunc nisl aliquam nisl, eget ultricies nunc nisl eget nunc.
                    </p>
                    <FaRegCircle style={{fontSize:'50px',color:'orange',float:'right'}} />
                    <Container   style={{height:'150px'}}>
                      <TbGeometry style={{fontSize:'50px',color:'orange'}}/>
                      <h4 style={{color:'black',fontFamily:"monospace"}}>Early Learning</h4>
                      <p style={{color:'black',fontFamily:"monospace",fontSize:'18px'}}>Kindergarten is an early childhood educational
                         environment where most young children engage in foundational.
                      </p>
                    </Container>
                     <IoTriangleOutline style={{fontSize:'50px',color:'orange'}} />
                  </Container>
                  <Container style={{height:'150px'}}>
                    <h5 style={{fontFamily:'monospace'}}>Creativity</h5>
                    <ProgressBar variant="warning" now={90} key={1} style={{height:'10px'}}/>
                    <br></br>
                    <h5 style={{fontFamily:'monospace'}}>Experiences</h5>
                    <ProgressBar  now={70} key={2} style={{height:'10px',color:'purple'}}/>
                  </Container>
                   <Button style={{backgroundColor:'#ee6a30',color:'white',letterSpacing:'1.5px', borderColor:'#ee6a30'}}>Your Learning</Button>
                </Container>
              </Col>
            </Row>
          </Container>
          <br></br>
          <Container style={{height:'700px',marginTop:'50px'}}>
            <Row>
            <Col>
            <Container fluid style={{float:'left',marginTop:'55px'}}>
                <h2 style={{fontSize:'45px',fontFamily:'cursive',fontWeight:'bold'}}>Safe, Fun & Educational – Just What Your Child Needs</h2>
                <p style={{fontSize:'20px',fontFamily:'cursive'}}>
                Dolor sit amet, consectetur adipiscing elit. Nibh ullamcorper felis arcu elementum. Viverra lectus nullam sagittis nunc imperdiet 
                leo felis. Ultrices mauris vitae cum bibendum Dolor sit amet, consectetur adipiscing elit. Dolor sit amet, consectetur adipiscing elit.
                </p>
            </Container>
                </Col>
                <Col>
                    <Container style={{height:'700px',backgroundImage:'url(img/about-1.png)',backgroundSize:'cover'}}>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <Container style={{height:'200px',width:'200px',borderRadius:'100%',backgroundColor:'wheat',paddingTop:'50px',marginTop:'0px'}}>
                        <h2 style={{fontSize:'35',color:'gary',fontFamily:'cursive',textAlign:'center'}}>@27 Years <br></br> Experience</h2>
                    </Container>
                    </Container>
                </Col>
                </Row>
            </Container>
            <br></br>
             <Container fluid style={{height:'400px',marginTop:'25px'}}>
                <Row>
                    <Col>
                        <Container style={{height:'350px',backgroundColor:'#ffdfe4',borderRadius:'25px'}}>
                            <img src='img/book.png' style={{paddingLeft:'10em'}} />
                            <h3 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Toddler</h3>
                            <h4 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>(2 - 3 Years)</h4>
                            <p  style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px',fontSize:'18px'}}>
                            Dolor sit amet, adipiscing elit. Nibh ullamcorper felis arcu elementum
                            </p>
                            <br></br>
                            <Button variant="primary" style={{marginLeft:'2em'}}>Learn More  </Button>
                        </Container>
                    </Col>
                    <Col>
                        <Container style={{height:'350px',backgroundColor:'#f5fbe3',borderRadius:'25px'}}>
                            <img src='img/phone.png' style={{paddingLeft:'12em'}} />
                            <h3 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Preschool</h3>
                            <h4 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>(3 - 4 Years)</h4>
                            <p  style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px',fontSize:'18px'}}>
                            Dolor sit amet, adipiscing elit. Nibh ullamcorper felis arcu elementum
                            </p>
                            <br></br>
                            <Button variant="primary" style={{marginLeft:'2em'}}>Learn More  </Button>
                        </Container>
                    </Col>
                    <Col>
                        <Container style={{height:'350px',backgroundColor:'#dbfef9',borderRadius:'25px'}}>
                            <img src='img/boy.png' style={{paddingLeft:'10em'}} />
                            <h3 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Kindergarten</h3>
                            <h4 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>(4 - 5 Years)</h4>
                            <p  style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px',fontSize:'18px'}}>
                            Dolor sit amet, adipiscing elit. Nibh ullamcorper felis arcu elementum
                            </p>
                            <br></br>
                            <Button variant="primary" style={{marginLeft:'2em'}}>Learn More  </Button>
                        </Container>
                    </Col>
                    <Col>
                        <Container style={{height:'350px',backgroundColor:'#e5e6fe',borderRadius:'25px'}}>
                            <img src='img/camical-book.png' style={{paddingLeft:'10em'}} />
                            <h3 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Pre-K Program</h3>
                            <h4 style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>(4.5 - 5.5 Years)</h4>
                            <p  style={{textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px',fontSize:'18px'}}>
                            Dolor sit amet, adipiscing elit. Nibh ullamcorper felis arcu elementum
                            </p>
                            <br></br>
                            <Button variant="primary" style={{marginLeft:'2em'}}>Learn More  </Button>
                        </Container>
                    </Col>
                </Row>
            </Container>
            <Container fluid style={{height:'800px'}}>
              <Container style={{height:'400px'}}>
                <Row>
                  <Col lg='6'>
                    <Container style={{height:'370px',border:'1px solid lightgray',padding:'25px',borderRadius:'10px',margin:'0 6px 6px 6px'}}>
                      <Container style={{height:'40px',width:'150px',backgroundColor:'purple',borderRadius:'25px',float:'left',paddingTop:'8px'}}>
                        <h6 style={{color:'white',textAlign:'center'}}>Our Teachers</h6>
                      </Container>
                      <br></br>
                      <Container style={{height:'340px',marginTop:'25px'}}>
                        <h2 style={{color:'gray',fontSize:'40px'}}>
                        Our Most Experience Teachers for Your Child
                      </h2>
                      <br></br>
                      <p style={{color:'gray',fontSize:'20px'}}>
                        Dolor sit amet, consectetur adipiscing elit. Nibh ullamcorper felis arcu
                           elementum. Viverra lectus nullam sagittis nunc imperdiet.
                      </p>
                      </Container>
                    </Container>
                  </Col>
                  <Col lg='6'>
                    <Container style={{height:'400px'}}>
                      <Row>
                        <Col lg='6'>
                          <Container style={{height:'400px'}}>
                            <Card style={{ width: '18rem' }}>
                              <Card.Img variant="top" src="img/man.png" />
                              <Card.Body>
                                <Card.Text>
                                  <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                    <EmailShareButton
                                      subject="Take a look"
                                      body="Thought you might like this:"
                                       url="https://email.com"
                                      aria-label="Share by email"
                                    >
                                      <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                    </EmailShareButton>
                                    
                                    <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                      <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                    </FacebookShareButton>
                                    <XShareButton
                                      title="Read this next"
                                      via="reactshare"
                                      hashtags={["react", "share"]}
                                      url="https://x.com"
                                      aria-label="Share on X"
                                    >
                                      <XIcon size={32} round style={{marginRight:'10px'}}/>
                                    </XShareButton>
                                    <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                      <WhatsappIcon size={32} round />
                                    </WhatsappShareButton>
                                  </Container>
                                  <h5 style={{color:'gray',textAlign:'center'}}>Jhon Alex</h5>
                                  <p style={{color:'gray',textAlign:'center'}}>Most Experience Teacher</p>
                                </Card.Text>
                              </Card.Body>
                            </Card>
                          </Container>
                        </Col>
                        <Col lg='6'>
                          <Container style={{height:'400px'}}>
                            <Card style={{ width: '18rem' }}>
                              <Card.Img variant="top" src="img/t1.png"/>
                              <Card.Body>
                                <Card.Text>
                                  <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                    <EmailShareButton
                                      subject="Take a look"
                                      body="Thought you might like this:"
                                       url="https://email.com"
                                      aria-label="Share by email"
                                    >
                                      <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                    </EmailShareButton>
                                    
                                    <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                      <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                    </FacebookShareButton>
                                    <XShareButton
                                      title="Read this next"
                                      via="reactshare"
                                      hashtags={["react", "share"]}
                                      url="https://x.com"
                                      aria-label="Share on X"
                                    >
                                      <XIcon size={32} round style={{marginRight:'10px'}}/>
                                    </XShareButton>
                                    <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                      <WhatsappIcon size={32} round />
                                    </WhatsappShareButton>
                                  </Container>
                                  <h5 style={{color:'gray',textAlign:'center'}}>Maria L.</h5>
                                  <p style={{color:'gray',textAlign:'center'}}>Most Experience Teacher</p>
                                </Card.Text>
                              </Card.Body>
                            </Card>
                          </Container>

                        </Col>
                      </Row>
                    </Container>
                  </Col>
                </Row>
              </Container>
               <Container style={{height:'400px'}}>
                 <Row>
                    <Col lg='3'>
                      <Container style={{height:'400px'}}>
                        <Card style={{ width: '18rem' }}>
                          <Card.Img variant="top" src="img/w5.jpg" style={{height:'190px'}}/>
                          <Card.Body>
                            <Card.Text>
                              <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                <EmailShareButton
                                  subject="Take a look"
                                  body="Thought you might like this:"
                                    url="https://email.com"
                                  aria-label="Share by email"
                                >
                                  <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                </EmailShareButton>
                                
                                <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                  <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                </FacebookShareButton>
                                <XShareButton
                                  title="Read this next"
                                  via="reactshare"
                                  hashtags={["react", "share"]}
                                  url="https://x.com"
                                  aria-label="Share on X"
                                >
                                  <XIcon size={32} round style={{marginRight:'10px'}}/>
                                </XShareButton>
                                <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                  <WhatsappIcon size={32} round />
                                </WhatsappShareButton>
                              </Container>
                              <h5 style={{color:'gray',textAlign:'center'}}>Maria L.</h5>
                              <p style={{color:'gray',textAlign:'center'}}>Most Experience Teacher</p>
                            </Card.Text>
                          </Card.Body>
                        </Card>
                      </Container>
                   </Col>
                   <Col lg='3'>
                      <Container style={{height:'400px'}}>
                        <Card style={{ width: '18rem' }}>
                          <Card.Img variant="top" src="img/w4.jpg" style={{height:'190px'}}/>
                          <Card.Body>
                            <Card.Text>
                              <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                <EmailShareButton
                                  subject="Take a look"
                                  body="Thought you might like this:"
                                    url="https://email.com"
                                  aria-label="Share by email"
                                >
                                  <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                </EmailShareButton>
                                
                                <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                  <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                </FacebookShareButton>
                                <XShareButton
                                  title="Read this next"
                                  via="reactshare"
                                  hashtags={["react", "share"]}
                                  url="https://x.com"
                                  aria-label="Share on X"
                                >
                                  <XIcon size={32} round style={{marginRight:'10px'}}/>
                                </XShareButton>
                                <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                  <WhatsappIcon size={32} round />
                                </WhatsappShareButton>
                              </Container>
                              <h5 style={{color:'gray',textAlign:'center'}}>Maria L.</h5>
                              <p style={{color:'gray',textAlign:'center'}}>Most Experience Teacher</p>
                            </Card.Text>
                          </Card.Body>
                        </Card>
                      </Container>
                   </Col>
                   <Col lg='3'>
                     <Container style={{height:'400px'}}>
                        <Card style={{ width: '18rem' }}>
                          <Card.Img variant="top" src="img/w3.webp" style={{height:'190px'}}/>
                          <Card.Body>
                            <Card.Text>
                              <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                <EmailShareButton
                                  subject="Take a look"
                                  body="Thought you might like this:"
                                    url="https://email.com"
                                  aria-label="Share by email"
                                >
                                  <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                </EmailShareButton>
                                
                                <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                  <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                </FacebookShareButton>
                                <XShareButton
                                  title="Read this next"
                                  via="reactshare"
                                  hashtags={["react", "share"]}
                                  url="https://x.com"
                                  aria-label="Share on X"
                                >
                                  <XIcon size={32} round style={{marginRight:'10px'}}/>
                                </XShareButton>
                                <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                  <WhatsappIcon size={32} round />
                                </WhatsappShareButton>
                              </Container>
                              <h5 style={{color:'gray',textAlign:'center'}}>Zeen Luis</h5>
                              <p style={{color:'gray',textAlign:'center'}}>Only Kidz Teacher</p>
                            </Card.Text>
                          </Card.Body>
                        </Card>
                      </Container>
                   </Col>
                   <Col lg='3'>
                     <Container style={{height:'400px'}}>
                        <Card style={{ width: '18rem' }}>
                          <Card.Img variant="top" src="img/wm2.webp"/>
                          <Card.Body>
                            <Card.Text>
                              <Container style={{height:'75px',display:'-ms-inline-grid',paddingLeft:'45px'}}>
                                <EmailShareButton
                                  subject="Take a look"
                                  body="Thought you might like this:"
                                    url="https://email.com"
                                  aria-label="Share by email"
                                >
                                  <EmailIcon size={32} round style={{marginRight:'10px'}}/>
                                </EmailShareButton>
                                
                                <FacebookShareButton hashtag="#reactshare" url="https://facebook.com" aria-label="Share on Facebook">
                                  <FacebookIcon size={32} round style={{marginRight:'10px'}}/>
                                </FacebookShareButton>
                                <XShareButton
                                  title="Read this next"
                                  via="reactshare"
                                  hashtags={["react", "share"]}
                                  url="https://x.com"
                                  aria-label="Share on X"
                                >
                                  <XIcon size={32} round style={{marginRight:'10px'}}/>
                                </XShareButton>
                                <WhatsappShareButton title="Read this next" url="9434489650" aria-label="Share on WhatsApp">
                                  <WhatsappIcon size={32} round />
                                </WhatsappShareButton>
                              </Container>
                              <h5 style={{color:'gray',textAlign:'center'}}>Emily S</h5>
                              <p style={{color:'gray',textAlign:'center'}}>Kidz Specialist</p>
                            </Card.Text>
                          </Card.Body>
                        </Card>
                      </Container>
                   </Col>
                 </Row>
               </Container>
            </Container>
        </section>
    );
}

export default About;