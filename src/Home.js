
import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, ProgressBar, Carousel, Form } from 'react-bootstrap';
import { BsBalloonHeartFill } from "react-icons/bs";
import { FaCrown } from "react-icons/fa";
import { TbAirBalloon } from "react-icons/tb";
 import { IoIosStar } from "react-icons/io";
 import { FaRegStarHalfStroke } from "react-icons/fa6";
 import { IoTriangleOutline } from "react-icons/io5";
 import { FaRegCircle } from "react-icons/fa";
 import { FaRegSquare } from "react-icons/fa6";
 import { TbGeometry } from "react-icons/tb";
 import { GiTeacher } from "react-icons/gi";
import { FaChalkboardTeacher } from "react-icons/fa";
import CountUp from 'react-countup';
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { FaPhoneVolume } from "react-icons/fa";
import { SiGooglemaps } from "react-icons/si";
import { CiClock2 } from "react-icons/ci";


export const Home = () => {
    return (
        <section id = "home">
          <Container fluid className='home-content' style={{height:'700px',width:'100%',backgroundColor:'#f5fbe3'}}>
            <Row>
                <Col>
                  <Container style={{height:'700px',backgroundImage:'url(img/hero1.png)',backgroundSize:'cover',paddingLeft:'100px'}}>
                    <h2 style={{color:'white',fontSize:'60px',fontFamily:'cursive',paddingTop:'450px',textAlign:'middle',textShadow:'2px 2px grey'}}>Admission Open</h2>
                  </Container>
                </Col>
                <Col>
                  <Container style={{height:'300px',paddingTop:'100px'}}>
                    <h1 style={{fontSize:'60px',fontFamily:'cursive',lineHeight:'80px'}}>
                      Happy Centre <br></br> For Learn With Joy
                    </h1>
                    <br></br>
                    <p style={{color:'grey',fontSize:'20px',fontFamily:'monospace'}}> Kindergarten is an early childhood educational environment where<br></br>
                        most young for your children life.</p>
                  </Container>
                  <br></br>
                   <style type="text/css">
                    {`
                    .btn-flat {
                      background-color:#ee6a30;
                      color: white;
                    }

                    .btn-xxl {
                      padding: 1rem 1.5rem;
                      font-size: 1.5rem;
                    }
                    `}
                  </style>
                  <Button variant="flat" size="xxl" style={{float:'middle',marginTop:'145px'}} >
                      Online Admission
                  </Button>
                </Col>
            </Row>
          </Container>
          <Container style={{height:'700px',marginTop:'50px'}}>
            <Row>
              <Col>
              <Container fluid style={{height:'50px',width:'150px',backgroundColor:'#6754e9',borderRadius:'25px',float:'left'}}>
                <h4 style={{color:'white',fontSize:'20px',textAlign:'center',paddingTop:'10px',letterSpacing:'2px'}}>About Us</h4>
              </Container>
              <Container fluid style={{float:'left',marginTop:'25px'}}>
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
          <Container fluid style={{height:'1000px',backgroundColor:'#783ae6'}}>
            <h5 style={{textAlign:'center',color:'white',fontFamily:'cursive',paddingTop:'50px',letterSpacing:'1.5px'}}>Our Classes</h5>
             <h2 style={{textAlign:'center',color:'white',fontFamily:'cursive',paddingTop:'10px',letterSpacing:'1.5px',fontSize:'50px'}}>
              Nurturing & Young Minds – with<br></br>
               Love & Learning
             </h2>
             < BsBalloonHeartFill style={{fontSize:'150px',color:'yellow',margin:'0 auto',display:'block',float:'left'}} />
             <FaCrown style={{fontSize:'150px',color:'gold',margin:'0 auto',display:'block'}}/>
             <TbAirBalloon style={{fontSize:'150px',color:'white',margin:'0 auto',display:'block',float:'right'}}/>
            <Container style={{height:'400px'}}>
              <Row>
                <Col>
                  <Container style={{height:'500px',backgroundColor:'wheat',borderRadius:'10%',paddingTop:'12px',marginTop:'25px'}}>
                    <Container style={{height:'250px',backgroundImage:'url(img/classes1.jpg)',backgroundSize:'cover',borderRadius:'10%'}}></Container>
                    <Container style={{height:'350px'}}>
                      <h4 style={{color:'grey',fontSize:'18PX',paddingTop:'15px'}}>12 / A S.N. Lane, kolkata - 16</h4>
                      <h2 style={{color:'black',fontSize:'30PX',paddingTop:'0px'}}>Last Day of School end of Year Picnic</h2>
                      <hr></hr>
                      <Container style={{height:'100px'}}>
                        <Row>
                          <Col>
                            <Container style={{height:'75px',borderColor:'1px gray'}}>
                              <Button style={{backgroundColor:'wheat',color:'gray'}}>Get Ticket</Button>
                            </Container>
                          </Col>
                          <Col>
                          <Container>
                            <h6 style={{color:'gray',letterSpacing:'1.5px'}}>( 08 Reviews ) </h6>
                            <Container style={{display:'inline'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                          </Col>
                        </Row>
                      </Container>
                    </Container>
                  </Container>
                </Col>
                <Col>
                  <Container style={{height:'500px',backgroundColor:'wheat',borderRadius:'10%',paddingTop:'12px',marginTop:'25px'}}>
                    <Container style={{height:'250px',backgroundImage:'url(img/classes2.png)',backgroundSize:'cover',borderRadius:'10%'}}></Container>
                    <Container style={{height:'350px'}}>
                      <h4 style={{color:'grey',fontSize:'18PX',paddingTop:'15px'}}>12 / A S.N. Lane, kolkata - 16</h4>
                      <h2 style={{color:'black',fontSize:'30PX',paddingTop:'0px'}}>Spring Garden Exploration Week for Children</h2>
                      <hr></hr>
                      <Container style={{height:'100px'}}>
                        <Row>
                          <Col>
                            <Container style={{height:'75px',borderColor:'1px gray'}}>
                              <Button style={{backgroundColor:'wheat',color:'gray'}}>Get Ticket</Button>
                            </Container>
                          </Col>
                          <Col>
                          <Container>
                            <h6 style={{color:'gray',letterSpacing:'1.5px'}}>( 08 Reviews ) </h6>
                            <Container style={{display:'inline'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                          </Col>
                        </Row>
                      </Container>
                    </Container>
                  </Container>
                </Col>
                <Col>
                  <Container style={{height:'500px',backgroundColor:'wheat',borderRadius:'10%',paddingTop:'12px',marginTop:'25px'}}>
                    <Container style={{height:'250px',backgroundImage:'url(img/classes3.jpg)',backgroundSize:'cover',borderRadius:'10%'}}></Container>
                    <Container style={{height:'350px'}}>
                      <h4 style={{color:'grey',fontSize:'18PX',paddingTop:'15px'}}>12 / A S.N. Lane, kolkata - 16</h4>
                      <h2 style={{color:'black',fontSize:'30PX',paddingTop:'0px'}}>Color Day Creative Festival With Creative Design</h2>
                      <hr></hr>
                      <Container style={{height:'100px'}}>
                        <Row>
                          <Col>
                            <Container style={{height:'75px',borderColor:'1px gray'}}>
                              <Button style={{backgroundColor:'wheat',color:'gray'}}>Get Ticket</Button>
                            </Container>
                          </Col>
                          <Col>
                          <Container>
                            <h6 style={{color:'gray',letterSpacing:'1.5px'}}>( 08 Reviews ) </h6>
                            <Container style={{display:'inline'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                          </Col>
                        </Row>
                      </Container>
                    </Container>
                  </Container>
                </Col>
              </Row>
            </Container>
            <IoIosStar style={{fontSize:'100px',color:'yellow',margin:'0 auto',display:'block',float:'right'}}/>
            <IoIosStar style={{fontSize:'100px',color:'yellow',margin:'0 auto',display:'block',float:'left'}}/>
            <IoIosStar style={{fontSize:'100px',color:'yellow',margin:'0 auto',display:'block'}}/>
          </Container>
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
                   <Button style={{backgroundColor:'#ee6a30',color:'white',letterSpacing:'1.5px'}}>Your Learning</Button>
                </Container>
              </Col>
            </Row>
          </Container>
          <Container fluid style={{height:'500px',marginTop:'25px'}}>
            <Container style={{height:'50px',width:'150px',backgroundColor:'purple',borderRadius:'25px',paddingTop:'10px',textAlign:'center'}}>
              <h5 style={{color:'white'}}>Our Teachers</h5>
            </Container>
            <br></br>
            <h2 style={{fontSize:'45px',fontFamily:'cursive',letterSpacing:'1.5px',textAlign:'center'}}> Meet With Our Teacher</h2>
            <p style={{fontSize:'18px',fontFamily:'cursive',letterSpacing:'1.5px',textAlign:'center'}}> 
              Dolor sit amet, consectetur adipiscing elit. Nibh ullamcorper as <br></br>
              felis arcu elementum viverra lectus nullam.
            </p>
            <br></br>
            <br></br>
            <Row>
              <Col>
               <Container style={{height:'350px',backgroundColor:"purple",borderTopLeftRadius:'125%'}}>
                <img src='img/t.png' alt='Teacher' style={{height:'350px',marginTop:'-75px'}}/>
                <h4 style={{color:'white',textAlign:'center'}}>Miss. Lara</h4>
               </Container>
              </Col>
              <Col>
                <Container style={{height:'350px',backgroundColor:"purple"}}>
                <img src='img/t2.png' alt='Teacher' style={{height:'350px',marginTop:'-75px'}}/>
                <h4 style={{color:'white',textAlign:'center'}}>Mr. Keneth</h4>
               </Container>
              </Col>
              <Col>
                <Container style={{height:'350px',backgroundColor:"purple",borderTopRightRadius:'125%'}}>
                <img src='img/t1.png' alt='Teacher' style={{height:'350px',marginTop:'-75px'}}/>
                <h4 style={{color:'white',textAlign:'center'}}>Miss. Sangita</h4>
               </Container></Col>
            </Row>
          </Container>
          <Container fluid style={{height:'500px',marginTop:'200PX'}}>
           <h2 style={{color:'black',textAlign:'center',fontFamily:'cursive',fontSize:'50px'}}>Our Class Room</h2>
           <Container fluid style={{height:'400px'}}>
            <br></br>
            <Row>
              <Col md='auto'>
                <Container style={{width:'425px'}}>
                  <img src='img/c.avif' alt='Class Room' style={{width:'425px'}}/>
                </Container>
              </Col>
              <Col md='auto'> 
                <Container style={{width:'425px'}}>
                  <img src='img/c1.avif' alt='Class Room' style={{width:'425px'}}/>
                </Container>
              </Col>
              <Col md='auto'>
               <Container style={{width:'425px'}}>
                <img src='img/c2.avif' alt='Class Room' style={{width:'425px'}}/>
               </Container>
              </Col>
              <Col md='auto'> 
                <Container style={{width:'425px'}}>
                  <img src='img/c3.avif' alt='Class Room' style={{width:'425px'}}/>
                </Container>
              </Col>
            </Row>
           </Container>
          </Container>
          <Container fluid style={{height:'500px',backgroundColor:'#783ae6'}}>
            <Row>
              <Col>
                <Container fluid style={{height:'200px',borderRight:'1px solid white',marginTop:'50px'}}>
                  <Row>
                    <Col></Col>
                    <Col>
                      <Container style={{height:'100px',paddingLeft:'25px'}}>
                        <FaChalkboardTeacher style={{color:'white',fontSize:'50px'}}/>
                        <br></br>
                        <CountUp
                          end={65}
                          duration={5} 
                          style={{color:'white',fontSize:'45px',textAlign:'center',marginLeft:'5px'}} 
                        />
                      </Container>
                    </Col>
                    <Col></Col>
                  </Row>
                  <br></br>
                  <h5 style={{color:'white',textAlign:'center',fontFamily:"cursive"}}>Exparts Teachers</h5>
                </Container>
              </Col>
              <Col>
                <Container fluid style={{height:'200px',borderRight:'1px solid white',marginTop:'50px'}}>
                  <Row>
                    <Col></Col>
                    <Col>
                      <Container style={{height:'80px'}}>
                        <GiTeacher style={{color:'white',fontSize:'50px'}}/>
                         <br></br>
                        <CountUp
                          end={5065}
                          duration={5} 
                          style={{color:'white',fontSize:'45px',textAlign:'center',marginLeft:'5px'}} 
                        />
                      </Container>
                    </Col>
                    <Col></Col>
                  </Row>
                  <br></br>
                  <br></br>
                  <h5 style={{color:'white',textAlign:'center',fontFamily:"cursive"}}>Class Completed</h5>
                </Container>
              </Col>
              <Col>
                <Container fluid style={{height:'200px',borderRight:'1px solid white',marginTop:'50px'}}>
                  <Row>
                    <Col></Col>
                    <Col>
                      <Container style={{height:'80px'}}>
                        <LiaChalkboardTeacherSolid style={{color:'white',fontSize:'50px'}}/>
                         <br></br>
                        <CountUp
                          end={25} 
                          duration={5} 
                          style={{color:'white',fontSize:'45px',textAlign:'center',marginLeft:'5px'}} 
                        />
                      </Container>
                    </Col>
                    <Col></Col>
                  </Row>
                  <br></br>
                  <br></br>
                  <h5 style={{color:'white',textAlign:'center',fontFamily:"cursive"}}>Year of Experience</h5>
                </Container>
              </Col>
              <Col>
                <Container fluid style={{height:'200px',borderRight:'1px solid white',marginTop:'50px'}}>
                  <Row>
                    <Col></Col>
                    <Col>
                      <Container style={{height:'80px'}}>
                        <GiTeacher style={{color:'white',fontSize:'50px'}}/>
                         <br></br>
                        <CountUp
                          end={6065}
                          duration={5} 
                          style={{color:'white',fontSize:'45px',textAlign:'center',marginLeft:'5px'}} 
                        />
                      </Container>
                    </Col>
                    <Col></Col>
                  </Row>
                  <br></br>
                  <br></br>
                  <h5 style={{color:'white',textAlign:'center',fontFamily:"cursive"}}>Students Enroll</h5>
                </Container>
              </Col>
            </Row>
          </Container>
          <Container style={{height:'400px',backgroundColor:'yellow',borderRadius:'25px',marginTop:'-175px'}}>
            <Row>
              <Col>
                <Container style={{height:'350px',padding:'45px',borderRightStyle:'dotted',borderColor:'gray',marginTop:'25px'}}>
                  <Container style={{height:'50px',width:'175px',backgroundColor:'purple',borderRadius:'25px',float:'left'}}>
                    <h5 style={{color:'white',textAlign:'center',paddingTop:'10px'}}>Session Time</h5>
                  </Container>
                  <br></br>
                  <br></br>
                  <br></br>
                    <h2 style={{color:'black',paddingTop:'10px',float:'left',fontSize:'45px'}}>Our session Times</h2>
                    <br></br>
                    <br></br>
                    <br></br>
                    <p style={{color:'black'}}>
                      Dolor sit amet, consectetur adipiscing elit. Nibh<br></br>
                         ullamcorper felis arcu elementum.
                    </p>
                </Container>
              </Col>
              <Col>
                <Container style={{height:'350px',padding:'25px',marginTop:'25px'}}>
                  <Container style={{height:'60px',backgroundColor:'white',borderRadius:'25px',paddingTop:'10px'}}>
                    <Row>
                      <Col>
                        <Container style={{height:'40px',borderRightStyle:'dotted',color:'gray',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>Early Drop Off</h5>
                        </Container>
                      </Col>
                      <Col>
                        <Container style={{height:'40px',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>8:00 am - 10:30 am</h5>
                        </Container>
                      </Col>
                    </Row>
                  </Container>
                  <br></br>
                  <Container style={{height:'60px',backgroundColor:'white',borderRadius:'25px',paddingTop:'10px'}}>
                    <Row>
                      <Col>
                        <Container style={{height:'40px',borderRightStyle:'dotted',color:'gray',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>Morning</h5>
                        </Container>
                      </Col>
                      <Col>
                        <Container style={{height:'40px',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>10.30am – 12.00am</h5>
                        </Container>
                      </Col>
                    </Row>
                  </Container>
                  <br></br>
                  <Container style={{height:'60px',backgroundColor:'white',borderRadius:'25px',paddingTop:'10px'}}>
                    <Row>
                      <Col>
                        <Container style={{height:'40px',borderRightStyle:'dotted',color:'gray',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>Lunch</h5>
                        </Container>
                      </Col>
                      <Col>
                        <Container style={{height:'40px',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>12pm – 1.00pm</h5>
                        </Container>
                      </Col>
                    </Row>
                  </Container>
                  <br></br>
                  <Container style={{height:'60px',backgroundColor:'white',borderRadius:'25px',paddingTop:'10px'}}>
                    <Row>
                      <Col>
                        <Container style={{height:'40px',borderRightStyle:'dotted',color:'gray',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>Afternoon</h5>
                        </Container>
                      </Col>
                      <Col>
                        <Container style={{height:'40px',paddingTop:'5px'}}>
                          <h5 style={{textAlign:'center'}}>2.00pm – 4.00pm</h5>
                        </Container>
                      </Col>
                    </Row>
                  </Container>
                </Container>
              </Col>
            </Row>
          </Container>
          <Container style={{height:'600px',marginTop:'75px'}}>
            <Container style={{height:'50px',width:'200px',backgroundColor:'purple',borderRadius:'25px',marginTop:'25px',paddingTop:'10px'}}>
              <h4 style={{color:'white',textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Testimonials</h4>
            </Container>
            <br></br>
            <Container>
                <h2 style={{fontSize:'45px',color:'gray',textAlign:'center',fontFamily:'cursive',letterSpacing:'1.5px'}}>Read Student's Parent Testimonials</h2>
            </Container>
            <br></br>
            <Container style={{height:'400px',marginTop:'45px'}}>
              <Carousel data-bs-theme="dark">
                <Carousel.Item>
                  <Container style={{height:'250px',marginTop:'5px',paddingTop:'0px'}}>
                    <Container style={{height:'250px'}}>
                      <Row>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <img
                              src='img/wm2.webp' style={{width:'100px',height:'100px',borderRadius:'50%',float:'right'}}
                              alt="First slide"
                            />
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <Container style={{display:'inline',height:'25px',paddingLeft:'450px'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                        </Col>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <p style={{fontSize:'20px'}}>"Flexiable Classesrefers to the <br></br> process of acquiring knowledge <br></br>
                            or skills the use of digital Supply <br></br> and the internet."</p>
                            <h4>Lyzia Smith</h4>
                            <h6>Student's Mother</h6>
                          </Container>
                        </Col>
                      </Row>
                    </Container>
                  </Container>
                </Carousel.Item>
                <Carousel.Item>
                  <Container style={{height:'250px',marginTop:'5px',paddingTop:'0px'}}>
                    <Container style={{height:'250px'}}>
                      <Row>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <img
                              src='img/m2.avif' style={{width:'100px',height:'100px',borderRadius:'50%',float:'right'}}
                              alt="First slide"
                            />
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <Container style={{display:'inline',height:'25px',paddingLeft:'450px'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                        </Col>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <p style={{fontSize:'20px'}}>"Flexiable Classesrefers to the <br></br> process of acquiring knowledge <br></br>
                            or skills the use of digital Supply <br></br> and the internet."</p>
                            <h4>Jhon Smith</h4>
                            <h6>Student's Father</h6>
                          </Container>
                        </Col>
                      </Row>
                    </Container>
                  </Container>
                </Carousel.Item>
                <Carousel.Item>
                  <Container style={{height:'250px',marginTop:'5px',paddingTop:'0px'}}>
                    <Container style={{height:'250px'}}>
                      <Row>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <img
                              src='img/wm3.jpg' style={{width:'100px',height:'100px',borderRadius:'50%',float:'right'}}
                              alt="First slide"
                            />
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <Container style={{display:'inline',height:'25px',paddingLeft:'450px'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                        </Col>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <p style={{fontSize:'20px'}}>"Flexiable Classesrefers to the <br></br> process of acquiring knowledge <br></br>
                            or skills the use of digital Supply <br></br> and the internet."</p>
                            <h4>Sarah Tylor</h4>
                            <h6>Student's Mother</h6>
                          </Container>
                        </Col>
                      </Row>
                    </Container>
                  </Container>
                </Carousel.Item>
                <Carousel.Item>
                 <Container style={{height:'250px',marginTop:'5px',paddingTop:'0px'}}>
                    <Container style={{height:'250px'}}>
                      <Row>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <img
                              src='img/man.png' style={{width:'100px',height:'100px',borderRadius:'50%',float:'right',border:'1px solid gray'}}
                              alt="First slide"
                            />
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <br></br>
                            <Container style={{display:'inline',height:'25px',paddingLeft:'450px'}}>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <IoIosStar style={{fontSize:'20px',color:'orange',margin:'0 auto'}}/>
                              <FaRegStarHalfStroke style={{fontSize:'17px',color:'orange',margin:'0 auto'}}/>
                            </Container>
                          </Container>
                        </Col>
                        <Col>
                          <Container style={{height:'250px'}}>
                            <p style={{fontSize:'20px'}}>"Flexiable Classesrefers to the <br></br> process of acquiring knowledge <br></br>
                            or skills the use of digital Supply <br></br> and the internet."</p>
                            <h4>Stiphen</h4>
                            <h6>Student's Father</h6>
                          </Container>
                        </Col>
                      </Row>
                    </Container>
                  </Container>
                </Carousel.Item>
              </Carousel>
            </Container>
          </Container>
          <Container fluid style={{height:'900px',marginTop:'50px',padding:'50px',backgroundColor:'#ee6a30'}}>
            <Container style={{height:'50px',width:'180px',backgroundColor:'purple',float:'left',borderRadius:'25px',paddingTop:'10px'}}>
              <h5 style={{color:'white',textAlign:'center',letterSpacing:'2px'}}>Contact Us</h5>
            </Container>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <Container fluid style={{height:'500px'}}>
              <Row>
                <Col lg='4'>
                 <Container style={{height:'500px',padding:'25px'}}>
                  <Row>
                    <Col sm='4'>
                    <br></br>
                      <Container style={{height:'500px'}}>
                        <FaPhoneVolume style={{color:'white',fontSize:'45px',float:'right',marginTop:'50px'}} />
                        <br></br>
                        <br></br>
                        <br></br>
                        <SiGooglemaps style={{color:'white',fontSize:'45px',float:'right',marginTop:'70px',marginLeft:'50px'}}/>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        < CiClock2 style={{color:'white',fontSize:'45px',float:'right',marginTop:'40px',marginLeft:'50px'}}/>
                      </Container>
                    </Col>
                    <Col sm='8'>
                      <Container style={{height:'350px',float:'left'}}>
                        <h2 style={{color:'white',letterSpacing:"2px"}}>Quick Contact Us</h2>
                        <br></br>
                        <h4 style={{color:'white',letterSpacing:"2px"}}>Contact Us</h4>
                        <p style={{color:'white',letterSpacing:"2px"}}>+91 9018726354 / kidz@gmail.com</p>
                        <br></br>
                        <h4 style={{color:'white',letterSpacing:"2px"}}>Our Location</h4>
                        <p style={{color:'white',letterSpacing:"2px"}}>S.N. Lane, Kol - 12, W.B. INDIA</p>
                        <br></br>
                        <h4 style={{color:'white',letterSpacing:"2px"}}>Working Time</h4>
                        <p style={{color:'white',letterSpacing:"2px"}}>Mon - Fri: 9:00 AM - 4:00 PM</p>
                        <p style={{color:'white',letterSpacing:"2px"}}>Sunday - Closed</p>
                      </Container>
                    </Col>
                  </Row>
                  </Container>
                </Col>
                <Col lg='8'>
                  <Container style={{height:'500px',padding:'(25px 0 0 155px)',marginLeft:'25px'}}>
                    <h4 style={{color:'white',letterSpacing:'2px',fontFamily:'cursive'}}>Send Message</h4>
                    <br></br>
                    <Container style={{height:'400px'}}>
                      <Form>
                        <Form.Group className='mb-3' controlId='formBasicName'>
                          <Form.Label style={{color:'white',letterSpacing:'2px'}}>Name</Form.Label>
                          <Form.Control type='text' placeholder='Enter your name' style={{width:'600px'}}/>
                        </Form.Group>
                        <Form.Group className='mb-3' controlId='formBasicEmail'>
                          <Form.Label style={{color:'white',letterSpacing:'2px'}}>Email</Form.Label>
                          <Form.Control type='email' placeholder='Enter your email' style={{width:'600px'}}/>
                        </Form.Group>
                        <Form.Group className='mb-3' controlId='formBasicPhone'>
                          <Form.Label style={{color:'white',letterSpacing:'2px'}}>Phone</Form.Label>
                          <Form.Control type='text' placeholder='Enter your phone number' style={{width:'600px'}}/>
                        </Form.Group>
                        <Form.Group className='mb-3' controlId='formBasicSubject'>
                          <Form.Label style={{color:'white',letterSpacing:'2px'}}>Subject</Form.Label>
                          <Form.Control type='text' placeholder='Enter your subject' style={{width:'600px'}}/>
                        </Form.Group>
                        <Form.Group className='mb-1' controlId='formBasicMessage'>
                          <Form.Label style={{color:'white',letterSpacing:'2px'}}>Message</Form.Label>
                          <Form.Control as='textarea' rows={6}  placeholder='Enter your message' style={{width:'600px'}}/>
                        </Form.Group>
                        <br></br>
                        <Button style={{backgroundColor:'yellow',color:'black',border:'2px solid yellow'}} type="submit">
                          Send Message 
                        </Button>
                      </Form>
                    </Container>
                  </Container>
                </Col>
              </Row>
            </Container>
          </Container>
        </section>
    );
}

export default Home;