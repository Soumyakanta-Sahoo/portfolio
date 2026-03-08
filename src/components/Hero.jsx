import { motion } from "framer-motion"
import { FaGithub, FaEnvelope } from "react-icons/fa"

function Hero() {

  return (

    <section className="hero">

      <div className="hero-bg"></div>

      <div className="hero-content">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Soumyakanta Sahoo
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          AI & Software Engineer
        </motion.h2>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Building intelligent systems and scalable software.
          B.Tech CSAI • Netaji Subhas University of Technology
        </motion.p>

        <div className="hero-buttons">

          <a
            href="https://github.com/Soumyakanta-Sahoo"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            <FaGithub /> GitHub
          </a>

          <a
            href="mailto:acsoumyakanta@gmail.com"
            className="btn btn-outline"
          >
            <FaEnvelope /> Contact
          </a>

        </div>

      </div>

    </section>

  )

}

export default Hero