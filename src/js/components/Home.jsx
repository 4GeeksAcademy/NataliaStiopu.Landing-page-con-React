import React from "react";
import Navbar from "./navbar.jsx"
import Jumbotron from "./jumbotron.jsx";
import Card from "./card.jsx"
import BarraBaja from "./barraBaja.jsx";

const cardsData = [
  {
    title: "Card title",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "Card title",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada."
  },
  {
    title: "Card title",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam."
  },
  {
    title: "Card title",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis lorem ut libero malesuada feugiat. Proin eget tortor risus."
  }
];

const Home = () => {
	return (
		<div className="text-center">
			<Navbar />
			<div className="container">
			<Jumbotron />
			<div className="row g-4 m-4">
				<div className="col-md-3">
					<Card title={cardsData[0].title} text={cardsData[0].text} buttonText="Go somewhere" />
				</div>

				<div className="col-md-3">
					<Card title={cardsData[1].title} text={cardsData[1].text} buttonText="Go somewhere" />
				</div>

				<div className="col-md-3">
					<Card title={cardsData[2].title} text={cardsData[2].text} buttonText="Go somewhere" />
				</div>

				<div className="col-md-3">
					<Card title={cardsData[3].title} text={cardsData[3].text} buttonText="Go somewhere" />
				</div>
			</div>
			</div>
			<BarraBaja />
		</div>
	);
};

export default Home

