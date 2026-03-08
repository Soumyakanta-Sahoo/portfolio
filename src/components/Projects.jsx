function Projects(){

const projects = [

{
title: "AQI Prediction & Forecasting using Machine Learning",
description:
"Machine learning pipeline to predict and forecast Air Quality Index for Indian cities using historical pollution datasets.",
tech: ["Python","Pandas","NumPy","Scikit-learn","XGBoost","Prophet"],
github:"#",
details:"#"
},

{
title: "E-commerce Website",
description:
"Responsive e-commerce website with product catalog, shopping cart, login/register system and checkout flow.",
tech: ["HTML","CSS","Bootstrap","JavaScript"],
github:"#",
details:"#"
}

]

return(

<section id="projects">

<div className="container">

<h2 className="section-title">Projects</h2>

<div className="projects-grid">

{projects.map((project,index)=>(

<div className="project-card" key={index}>

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="tech-stack">

{project.tech.map((tech,index)=>(
<span key={index}>{tech}</span>
))}

</div>

<div className="project-actions">

<a
href={project.github}
target="_blank"
rel="noreferrer"
className="btn small"
>
GitHub
</a>

<a
href={project.details}
className="btn-outline small"
>
Details
</a>

</div>

</div>

))}

</div>

</div>

</section>

)

}

export default Projects