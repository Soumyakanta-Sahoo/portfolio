import { FaEnvelope, FaPhone, FaGithub } from "react-icons/fa"

function Contact(){

return(

<section id="contact">

<div className="container">

<h2 className="section-title">Contact</h2>

<div className="contact-container">

<div className="contact-card">

<p>
<FaEnvelope />
<a href="mailto:acsoumyakanta@gmail.com">
 acsoumyakanta@gmail.com
</a>
</p>

<p>
<FaPhone />
<a href="tel:+916371958466">
 +91 6371958466
</a>
</p>

<p>
<FaGithub />
<a
href="https://github.com/Soumyakanta-Sahoo"
target="_blank"
rel="noreferrer"
>
 GitHub Profile
</a>
</p>

</div>

</div>

</div>

</section>

)

}

export default Contact