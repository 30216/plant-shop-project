import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6')",
        height: "100vh",
        backgroundSize: "cover",
        color: "white",
        textAlign: "center",
        paddingTop: "150px"
      }}
    >
      <h1>GreenLeaf Plant Store</h1>

      <p>
        Welcome to GreenLeaf. We sell beautiful houseplants
        to make your home fresh and vibrant.
      </p>

      <Link to="/products">
        <button>Get Started</button>
      </Link>

    </div>
  );
}

export default LandingPage;