import {useEffect,useState} from 'react';
import {Container,Row} from 'react-bootstrap';
import SingleServices from '../SingleServices/SingleServices';
import {api} from '../../../api';
export default function Services(){
 const [data,setData]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;api('/services').then(x=>{if(active)setData(x)}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[]);
 return <section id="services" className="mt-5 pt-5 pb-5 bg-light"><Container><h2 className="text-center section-title">Our services</h2><p className="text-muted text-center">Example services and prices for this booking demo.</p>
 {error?<p role="alert">{error}</p>:!data?<p role="status">Loading services…</p>:<Row className="mt-4">{data.map(s=><SingleServices key={s._id} service={s}/>)}</Row>}</Container></section>
}
