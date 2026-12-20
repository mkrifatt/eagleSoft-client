import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter,Route,Switch} from 'react-router-dom';
import Home from './Components/HomeComponents/Home/Home';
import NavBar from './Components/SharedComponents/NavBar/NavBar';
import {BookService,Bookings} from './Booking';
export default function App(){return <BrowserRouter><NavBar/><main><Switch>
<Route exact path={['/','/home']} component={Home}/>
<Route exact path="/services/:id/book" component={BookService}/>
<Route exact path={['/bookings','/dashboard','/dashboard/userOrder']} component={Bookings}/>
<Route><p className="container mt-5">This page is not part of the public demo. <a href="/">Browse services</a>.</p></Route>
</Switch></main></BrowserRouter>}
