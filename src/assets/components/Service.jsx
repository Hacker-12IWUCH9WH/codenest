const service = ({img,title,description,price,button}) => {

    return (
        
        <div className="service-item">

            <img src={img} alt="image" />
            <h1 className="title">{title}</h1>
            <p className="description">{description}</p>
            <span className="price">{price}</span>
            <button className="btn">{button}</button>
        </div>
    );
};

export default service;


