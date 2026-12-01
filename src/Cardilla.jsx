import "./Cardilla.css";
function Cardilla(props){
    return(
        <div className="contenedor">
            <div className="co1">
                <h1>{props.tit}</h1>
                <p>{props.desc}</p>
            </div>
            <div className="co2">
                <img src={props.img} alt="" />
            </div>
        </div>
    );
}
export default Cardilla;