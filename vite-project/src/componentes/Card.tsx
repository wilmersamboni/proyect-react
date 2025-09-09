
function Card(){
     
   
    return(
        <div className="card" style={{width:"350px"}}>
            <div className="card-body">
                <CardBody title={"Hola mundo"} text={"estamos dentro de la card"}/>
            </div>
        </div>
    )
}

interface CardBodyPropos{
        title: string;
        text?: string
    }
export function CardBody(props: CardBodyPropos){
    const {title, text}= props;
    return (
        <>
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        {/*<a href="#" className="btn btn-primary">Go somewhere</a>*/}
        </>
    )
}
export default Card;