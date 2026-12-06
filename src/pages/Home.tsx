import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <p>Hello, welcome to the home page!</p>
      <h1>I am Kyla Mae Regala</h1>
      <h2>BSIT Student</h2>
      
      <p>
        I am a student of Cebu Technological University Danao Campus. I am currently pursuing a degree in Bachelor of Science in Information Technology. I have a passion for web development and I am always eager to learn new technologies and improve my skills. I am also interested in UI/UX design and I enjoy creating user-friendly interfaces. In my free time, I like to read tech blogs, watch tutorials, and work on personal projects to enhance my knowledge and experience in the field of web development.
      </p>
      <Link to="/projects">View My Projects</Link>
    </main>
  );
}

export default Home;    