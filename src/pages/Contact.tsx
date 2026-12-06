function Contact() {
  return (
    <main>  
        <h1>Contact</h1>
        <p>Email: kylaregala95@gmail.com</p>
        <p>Phone: (123) 456-7890</p>

        <form>
            <label>
                Name:
                <input type="text" name="name" />
            </label>
            <label>
                Email:
                <input type="email" name="email" />
            </label>
            <label>Message</label>
                <textarea rows = {4} />
            
            <button type="button">Submit</button>
        </form>
    </main>
  );
}

export default Contact;