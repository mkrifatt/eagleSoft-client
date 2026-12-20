import {useState,useEffect} from 'react';
import {Button,Container,Card} from 'react-bootstrap';
import {Link,useHistory,useParams,useLocation} from 'react-router-dom';
import {api} from './api';
export function BookService(){
 const {id}=useParams(),history=useHistory();
 const [service,setService]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{let on=true;api('/services/'+encodeURIComponent(id)).then(x=>{if(on)setService(x)}).catch(e=>{if(on)setError(e.message)});return()=>{on=false}},[id]);
 async function book(){if(busy)return;setBusy(true);setError('');try{await api('/bookings',{method:'POST',body:JSON.stringify({serviceId:id})});history.push('/bookings',{created:true});}catch(e){setError(e.message);setBusy(false)}}
 return <Container className="py-5"><h1 className="h3">Demo booking</h1><p>A demo booking does not schedule a real appointment or collect payment.</p>{error&&<p role="alert">{error}</p>}
 {service?<Card className="p-4"><h2 className="h4">{service.name}</h2><p>{service.textArea}</p><p>Example price: ${service.price}</p><div><Button onClick={book} disabled={busy}>{busy?'Saving…':'Confirm demo booking'}</Button></div></Card>:!error&&<p role="status">Loading service…</p>}<a href="/#services" className="btn btn-link pl-0">Back to services</a></Container>
}
export function Bookings(){
 const loc=useLocation();const [items,setItems]=useState(null),[busy,setBusy]=useState(''),[error,setError]=useState('');
 useEffect(()=>{let on=true;api('/bookings').then(x=>{if(on)setItems(x)}).catch(e=>{if(on)setError(e.message)});return()=>{on=false}},[]);
 async function cancel(id){if(busy)return;setBusy(id);setError('');try{await api('/bookings/'+encodeURIComponent(id),{method:'DELETE'});setItems(x=>x.filter(i=>i._id!==id));}catch(e){setError(e.message);}finally{setBusy('')}}
 return <Container className="py-5"><h1 className="h3">My demo bookings</h1><p>Only bookings from this browser are shown.</p>{loc.state?.created&&items?.length>0&&<p className="text-success" role="status">Demo booking saved.</p>}{error&&<p role="alert">{error}</p>}
 {!items?!error&&<p role="status">Loading bookings…</p>:!items.length?<p>No demo bookings yet.</p>:items.map(x=><Card key={x._id} className="p-3 mb-3"><h2 className="h5">{x.name}</h2><p>Example price: ${x.price} · {new Date(x.createdAt).toLocaleDateString()}</p><div><Button variant="outline-danger" disabled={!!busy} onClick={()=>cancel(x._id)}>{busy===x._id?'Cancelling…':'Cancel demo booking'}</Button></div></Card>)}<a className="btn btn-link pl-0" href="/#services">Browse services</a></Container>
}
