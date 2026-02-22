import { useState } from "react";

const Contact = () => {
  const [data, setData] = useState({ name: "", email: "", msg: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully");
  };

  return (
    <div className="container py-5">
      <h2 className="text-center">Get In Touch</h2>

      <form onSubmit={handleSubmit} className="card p-4 mt-4 shadow">
        <input
          className="form-control mb-3"
          placeholder="Name"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <textarea
          className="form-control mb-3"
          placeholder="Message"
          onChange={(e) => setData({ ...data, msg: e.target.value })}
        />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
};

export default Contact;