import { motion } from "motion/react";
function Contact({ contactRef }) {
  return (
    <motion.div
      ref={contactRef}
      initial={{ opacity: 1, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="flex flex-col items-center gap-4 mb-8"
    >
      <div className="flex items-center gap-4">
        <hr className="w-20 border-purple-500 mt-2" />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className=" text-white bg-purple-600 max-w-50 rounded-full p-1.5"
        >
          <h1>Get In Touch</h1>
        </motion.div>
        <hr className="w-20 border-purple-500 mt-2" />
      </div>
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-white"
      >
        Have a project in mind? Let's work together!
      </motion.span>
      <div className=" grid grid-cols-2 text-2xl text-white gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="border border-purple-600 rounded-xl p-10 flex flex-col min-h-105 gap-4"
        >
          <h1 className="text-xl ">Contact Information</h1>
          <span className="text-sm hover:scale-105 cursor-pointer">
            📧
            <span className="ml-2">Salman@example.com</span>
          </span>
          <span className="text-sm hover:scale-105 cursor-pointer">
            📞<span>+92 3XX XXXXXXX</span>
          </span>
          <span className="text-sm hover:scale-105 cursor-pointer">
            📍
            <span className="ml-2 ">Pakistan</span>
          </span>

          <a
            href="https://github.com/salmanshahi"
            className=" text-sm  text-white flex
             gap-2 hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
            </svg>
            GitHub
          </a>
        </motion.div>
        <div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="border border-purple-600 rounded-xl p-10 flex flex-col min-h-105 gap-4 "
          >
            <form className="flex flex-col gap-3">
              <label htmlFor="Name">
                <input
                  type="text"
                  placeholder="Name"
                  id="Name"
                  className="text-sm w-full border border-purple-600 outline-none rounded-full p-2"
                />
              </label>
              <label htmlFor="Email">
                <input
                  type="email"
                  placeholder="Email"
                  id="Email"
                  className="text-sm w-full border border-purple-600 outline-none rounded-full p-2 "
                />
              </label>
              <label htmlFor="Subject">
                <input
                  type="text"
                  placeholder="Subject"
                  id="Subject"
                  className="text-sm w-full border border-purple-600 outline-none rounded-full p-2"
                />
              </label>
              <textarea
                name="message"
                placeholder="Your Message"
                className="outline-none border border-purple-600 rounded-lg text-sm p-2 w-full"
              ></textarea>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.8 }}
                className="text-white text-sm rounded-full bg-purple-600 cursor-pointer w-full p-2  "
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;
