import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <main>
        <h1>My Projects</h1>

        <ProjectCard
          title="LBK Cafe POS"
          description="A Cafe Point-of-Sale and Ordering System that allows customers to browse the menu, customize their orders, choose add-ons, and view their order summary and payment details. This was my first project during my first year in college, where I learned the basics of creating a website using HTML, CSS, and JavaScript."
          tech="HTML, CSS, JavaScript"
        />
        <ProjectCard
          title="AutoAttend"
          description="An Automated Online Attendance System designed to make attendance monitoring easier and more organized. It includes user registration, login, attendance records, and login logs. Through this project, I gained more knowledge in PHP, MySQL, and building functional web applications."
          tech="PHP, MySQL"
        />
        <ProjectCard
          title="SakayCebu"
          description="A Transportation Guide System concept designed to help users find transportation information and understand available routes in Cebu."
          tech="HTML, CSS, JavaScript, PHP, MySQL"
        />

    </main>
  );
}
export default Projects;