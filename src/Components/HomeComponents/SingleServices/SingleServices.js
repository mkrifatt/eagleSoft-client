import {Button,Card,Col} from 'react-bootstrap';
import {Link} from 'react-router-dom';
import './SingleServices.css';
export default function SingleServices({service:s}) {return <Col md={4} className="p-2"><Card className="text-center p-4 h-100"><Card.Img variant="top" src={s.image} alt="" loading="lazy"/><h3 className="h5 mt-3 name">{s.name}</h3><p className="text-muted">{s.textArea}</p><div className="d-flex justify-content-between align-items-center mt-auto"><strong>${s.price}</strong><Button as={Link} to={'/services/'+s._id+'/book'} className="btn-brand" variant="danger">View service</Button></div></Card></Col>}
