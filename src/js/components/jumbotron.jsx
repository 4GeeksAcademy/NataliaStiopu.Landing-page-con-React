function Jumbotron() {
  return (
    <div className="container my-4">
      <div className="p-5 bg-body-secondary rounded-3">
        <h1 className="display-5 fw-bold">
          A Warm Welcome!
        </h1>

        <p className="col fs-5">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Integer posuere erat a ante. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Integer posuere erat a ante. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        </p>
        <button className="btn btn-primary btn-lg">
          Call to action
        </button>
      </div>
    </div>
  );
}

export default Jumbotron;