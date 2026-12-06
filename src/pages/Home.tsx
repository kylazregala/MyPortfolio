
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <p>Hello, Dear Visitor!</p>

      <h1>I'm Kyla Mae Regala</h1>

      <h2>BSIT Student | Aspiring IT Professional</h2>

      <p>
        I enjoy creating functional and user-friendly web applications
        while continuously learning and improving my technical skills.
      </p>

      <div className="home-buttons">
        <Link to="/projects">View My Projects →</Link>
      </div>

      <p>Currently learning • Building • Growing</p>
    </main>
  );
}

export default Home;
