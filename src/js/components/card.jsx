function Card({ title, text, buttonText }) {
  return (
    <div className="card h-100 d-flex flex-column">

      <div className="bg-secondary" style={{ height: "150px" }}></div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>

        <p className="card-text">{text}</p>

        <button className="btn btn-primary mt-auto">
          {buttonText}
        </button>
      </div>

    </div>
  );
}

export default Card;