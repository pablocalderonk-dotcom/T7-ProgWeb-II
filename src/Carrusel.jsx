function Carrusel(){
    return(
        <div>
            <div id="carouselExampleIndicators" className="carousel slide" style={{width:"100%", maxWidth:"450px", margin:"0 auto"}}>
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UuQLG1euJfOgPSlv3UIyo-CGJtTYgSIH43BiPgac2Q&s=10" className="d-block w-100"style={{height:"450px"}} alt="..."/>
                </div>
                <div className="carousel-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3MxMFAWZ6f8Mzu3vlEbie1sbGpDGNBYIxoIfSHuYe-g&s=10" className="d-block w-100"style={{height:"450px"}}alt="..."/>
                </div>
                <div className="carousel-item">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsXr22J7ZgL_IMGr3Nu1RapIqTil0E0MmZdWbk4PhVww&s=10" className="d-block w-100" style={{height:"450px"}}alt="..."/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
            </div>
        </div>
    );
}
export default Carrusel;