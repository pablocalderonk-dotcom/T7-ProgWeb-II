import "./TopPeliculas.css";

function TopPeliculas() {
    return (
        <div className="top-peliculas">
            <h1>Top 5 Peliculas de Navidad</h1>
            <p>Mis peliculas favoritas para ver en diciembre</p>

            <div className="accordion" id="accordionPeliculas">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            1. Mi Pobre Angelito
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionPeliculas">
                        <div className="accordion-body">
                            <strong>Año: 1990</strong> Kevin se queda solo en casa en Navidad y tiene que defender su casa de dos ladrones.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            2. El Grinch
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionPeliculas">
                        <div className="accordion-body">
                            <strong>Año: 2000</strong> El Grinch odia la Navidad y decide robar todos los regalos de Villa Quien.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            3. El Expreso Polar
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionPeliculas">
                        <div className="accordion-body">
                            <strong>Año: 2004</strong> Un niño que ya no cree en Santa sube a un tren magico que va al Polo Norte.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                            4. Santa Clausula
                        </button>
                    </h2>
                    <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionPeliculas">
                        <div className="accordion-body">
                            <strong>Año: 1994</strong> Scott se convierte en Santa Claus sin querer y tiene que aprender a ser el nuevo Santa.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                            5. Pesadilla Antes de Navidad
                        </button>
                    </h2>
                    <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionPeliculas">
                        <div className="accordion-body">
                            <strong>Año: 1993</strong> Jack Skellington, el rey de Halloween, descubre la Navidad y quiere celebrarla a su manera.
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default TopPeliculas;