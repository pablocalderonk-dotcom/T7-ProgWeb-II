import { useState, useEffect } from "react";
import "./Estados.css"

function Estados(){
    const [tiempo, setTiempo] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });

    useEffect(() => {
        const actualizar = () => {
            const ahora = new Date();
            const navidad = new Date("2026-12-25T00:00:00");
            const diferencia = navidad - ahora;

            if(diferencia > 0){
                setTiempo({
                    dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
                    horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
                    minutos: Math.floor((diferencia / (1000 * 60)) % 60),
                    segundos: Math.floor((diferencia / 1000) % 60)
                });
            }
        };

        actualizar();
        const intervalo = setInterval(actualizar, 1000);
        return () => clearInterval(intervalo);
    }, []);

    return(
        <div className="contador-fondo">
            <p className="contador-sub">✨ Falta muy poquito para ✨</p>
            <h1 className="contador-titulo">NAVIDAD</h1>
            
            <div className="contador-cajas">
                <div className="caja">
                    <span className="numero">{tiempo.dias}</span>
                    <span className="texto">Días</span>
                </div>
                <div className="caja">
                    <span className="numero">{tiempo.horas}</span>
                    <span className="texto">Horas</span>
                </div>
                <div className="caja">
                    <span className="numero">{tiempo.minutos}</span>
                    <span className="texto">Minutos</span>
                </div>
                <div className="caja rojo">
                    <span className="numero">{tiempo.segundos}</span>
                    <span className="texto">Segundos</span>
                </div>
            </div>
            <p className="contador-mensaje"> Papá Noel ya está preparando tu regalo </p>
        </div>
    );
}
export default Estados;