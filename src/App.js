import React, { Component } from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Switch} from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Home from './Home';
import About from './About';
import Services from './Service';
import Page1 from './Page1';
import Page2 from './Page2';
import Page3 from './Page3';
import Contact from './Contact';
import Footer from './components/Footer';
import { NavigationBar} from './components/NavigationBar';
import Layout from './components/Layout';
import ScrollToTop from "react-scroll-to-top";
import TidioChat from  './TidioChat';

 








class App extends Component {

 

  render () {
     return (
      <React.Fragment>
         <NavigationBar/>
         <Layout/>
         <Router>
          <Switch>
            <Route exact path='/' component={Home}></Route>
            <Route path='/about' component={About}></Route>
            <Route path='/service' component={Services}></Route>
            <Route path='/page1' component={Page1}></Route>
            <Route path='/page2' component={Page2}></Route>
            <Route path='/page3' component={Page3}></Route>
            <Route path='/contact' component={Contact}></Route>
            <Route path='/footer' component={Footer}></Route>
          </Switch>
          </Router>
          <>
            <TidioChat style={{bottom: "20px", right: "20px" }} />
          </>
          <ScrollToTop smooth color="#6f00ff" style={{float:'left',marginRight:'250px'}}/>
          <Footer/>
      </React.Fragment>
    );
 }
}

export default App;
