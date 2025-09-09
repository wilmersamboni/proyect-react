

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