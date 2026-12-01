import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import "./Estructura.css";
import Cardilla from "./Cardilla.jsx";
import Carrusel from "./Carrusel.jsx";
import Imagenes from "./Imagenes.jsx";
import Estados from "./Estados.jsx";
import RedesSociales from "./Redes.jsx";
import Historia from "./TopPeliculas.jsx";

function Pag0(){
    return(
        <div>
            <Cardilla tit="Muérdago" desc="Bajo el muérdago no se pedía un beso, se pedía un momento. Un momento para abrazar a quien querías y decirle, sin palabras, que tu Navidad era más bonita solo porque esa persona estaba ahí." img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrSCIGbFhZMRDy88aCAmwDT3112AWSX1PYqB80-GalVw&s=10"/>
            <Cardilla tit="Trineo" desc="Ya no esperamos el trineo en la ventana como antes. Ahora lo esperamos en el corazón. Porque crecer no es dejar de creer en la Navidad, es entender que ahora nos toca a nosotros ser la magia para los que vienen detrás." img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpeFCRPTSODVKmVaM3_sSZPqeahW4IkOStASzUG-7pCw&s=10"/>
        </div>
    );
}
function Pag1(){
    return(
        <div>
            <Carrusel/>
        </div>
    );
}
function Pag2(){
    return(
        <div>
            <Imagenes/>
        </div>
    );
}
function Pag3(){
    return(
        <div>
            <Estados/>
        </div>
    );
}
function Pag4(){
    return(
        <div>
            <Historia/>
        </div>
    );
}

function Estructura(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>FELIZ NAVIDAD</h1>
                <p>Que esta Navidad nos encuentre juntos, como antes, como siempre</p>
            </div>
            <div className="c2">
                <ul>
                    <li><Link to="/">Bienvenida</Link></li>
                    <li><Link to="/PAG1">Bootstrap</Link></li>
                    <li><Link to="/PAG2">Imagenes</Link></li>
                    <li><Link to="/PAG3">Estados</Link></li>
                    <li><Link to="/PAG4">TopPeliculas</Link></li>
                </ul>
            </div>
            <div className="c3">
                <Routes>
                    <Route path="/" element={<Pag0/>}/>
                    <Route path="/PAG1" element={<Pag1/>}/>
                    <Route path="/PAG2" element={<Pag2/>}/>
                    <Route path="/PAG3" element={<Pag3/>}/>
                    <Route path="/PAG4" element={<Pag4/>}/>
                    <Route path="*" element={<h1>No encontrado</h1>}/>
                </Routes>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <h3>Calderon Khuno Pablo Santos</h3>
            </div>
        </div>
    );
}
export default Estructura;