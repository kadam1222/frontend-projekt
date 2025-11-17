import { TfiShoppingCartFull } from "react-icons/tfi";
import { FaMagnifyingGlass } from "react-icons/fa6";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import axios from "axios";
import http from "../http-common";
import { useEffect ,useState } from "react";



export default function Header(){
  const [fokat, setFokat] = useState()
  const [kereso,setKereso] = useState("")
  const [error,setError] = useState()

  const CategoryDropdown = ({ title }) => (
  <NavDropdown title={title} id={`nav-${title}`}>
    {fokat && fokat
      .filter(f => !f.katazon)
      .map((f) => (
        <NavDropdown
          key={f.id}
          title={f.kat_nev}
          id={`nav-sub-${f.id}`}
        >
          {getSubcategories(f.id).length > 0 ? (
            getSubcategories(f.id).map(sub => (
              <NavDropdown.Item key={sub.id} >
                {sub.kat_nev}
              </NavDropdown.Item>
            ))
          ) : (
            <NavDropdown.Item disabled>Nincs alkategória</NavDropdown.Item>
          )}
        </NavDropdown>
      ))
    }
  </NavDropdown>
);

const getSubcategories = (parentId) => {
  return fokat.filter(k => k.katazon === parentId);
};



  const fetchData = async () =>{
    try{ 
      const response = await http.get('/konyvek/kategoria');
      setFokat(response.data)
    }
    catch(error){
      setError(error.message);
      console.error('Error fetching data: ', error);
    }
  }

  useEffect(()=>{      
    fetchData();
  }, [])
  
  return(
        <div>
            <div style={{display:"flex", alignItems: "center", flexWrap:"nowrap", justifyContent:"space-around"}}>
                <h2>Bolt</h2>
                <div>
                    <input placeholder="Keresés..." style={{width:"500px", height:"30px",  border:"1px solid rgba(0, 0, 0, 0.25)"}}></input>
                    <button style={{width:"40px", height:"34px", border:"1px solid rgba(0, 0, 0, 0.25)"}}><FaMagnifyingGlass /></button>
                </div>
                <a>Belépés/Regisztráció</a>
                <a><TfiShoppingCartFull /></a>
            </div> 
            <Navbar expand="lg" className="bg-body-tertiary">
              <Container>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                  <CategoryDropdown title="Könyv" />
                  <CategoryDropdown title="E-Könyv" />
                  <CategoryDropdown title="Antikvárium" />
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </div>
    )
}