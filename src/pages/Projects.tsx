
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <main>
      <h1>My Projects</h1>

      <p>
        Here are some of the projects I have worked on during my
        college journey. Each project has helped me develop my
        programming skills and gain experience in web development.
      </p>

      <ProjectCard
        title="LBK Cafe POS"
        description="A Cafe Point-of-Sale and Ordering System that allows customers to browse the menu, customize orders, select add-ons, and view their order summary and payment details. This was my first college project, where I learned the fundamentals of web development and working with HTML, CSS, and JavaScript."
        tech="HTML, CSS, JavaScript"
      />

      <ProjectCard
        title="AutoAttend"
        description="An Automated Online Attendance System designed to make attendance monitoring easier and more organized. It includes user registration, login authentication, attendance records, and login logs. This project helped me improve my knowledge of PHP, MySQL, and frontend development."
        tech="PHP, MySQL, HTML, CSS, JavaScript"
      />

      <ProjectCard
        title="SakayCebu"
        description="A Transportation Guide System concept designed to help users find transportation information and understand available routes in Cebu. This project focuses on making transportation information easier to access and understand."
        tech="HTML, CSS, JavaScript, PHP, MySQL"
      />

    </main>
  );
}

export default Projects;
