import React, { useState } from "react";
import Footer from "./Footer";

const Contact = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");

  const submitHandle = (e) => {
    e.preventDefault();
    setname("");
    setemail("");
    setmessage("");
  };

  return (
    <>
      <div className="text-center mt-5 space-y-5 p-3">
        <h1 className="text-3xl md:text-5xl font-bold">GET IN TOUCH WITH US</h1>
        <p>
          We're here to help you. reach out to us for any assistance, questions
          or feedback.
        </p>
        <div className="flex justify-center w-full">
          <form
            onSubmit={submitHandle}
            className="shadow-xl shadow-black mt-5 w-full p-10 md:w-1/2 flex flex-col items-center gap-5"
          >
            <h2 className="text-2xl font-medium">CONTACT FORM</h2>
            <input
            required
              value={name}
              onChange={(e) => setname(e.target.value)}
              className="border-2 w-full px-4 py-2 rounded-sm hover:scale-105 active:scale-105 transition-all"
              type="text"
              placeholder="Name"
            />
            <input
              required
              value={email}
              onChange={(e) => setemail(e.target.value)}
              className="border-2 px-4 w-full py-2 rounded-sm hover:scale-105 active:scale-105 transition-all"
              type="Email"
              placeholder="Email"
            />
            <textarea
            required
              value={message}
              onChange={(e) => setmessage(e.target.value)}
              className="border-2 px-4 py-2 w-full rounded-sm hover:scale-105 active:scale-105 transition-all"
              placeholder="Message"
              rows={4}
            ></textarea>
            <button className=" bg-black p-1 w-full text-white rounded-sm hover:scale-105 active:scale-100 transition-all">
              Shop Now
            </button>
          </form>
        </div>
        <h2 className="mt-10 text-2xl font-medium">CUSTOMER SERVICE</h2>
        <div className="md:flex justify-around">
          <p>
            <span className="font-bold">Call us</span> 8669364937
          </p>
          <p>
            <span className="font-bold">Email us</span> nike@email.com
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
