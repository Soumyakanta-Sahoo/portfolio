function Experience(){

const experiences = [

{
role:"Lead Student Volunteer",
org:"AISEP & AIMI Faculty Development Programmes",
year:"2025",
points:[
"Led a student volunteer team for national level AI faculty development programmes",
"Coordinated with faculty members and guest speakers",
"Assisted in technical lab sessions and demonstrations",
"Managed event logistics for national AI programs"
]
}

]

return(

<section id="experience">

<div className="container">

<h2 className="section-title">Experience</h2>

<div className="experience-container">

{experiences.map((exp,index)=>(

<div className="experience-card" key={index}>

<div className="experience-header">

<h3>{exp.role}</h3>

<span className="exp-year">{exp.year}</span>

</div>

<h4>{exp.org}</h4>

<ul>

{exp.points.map((point,i)=>(
<li key={i}>{point}</li>
))}

</ul>

</div>

))}

</div>

</div>

</section>

)

}

export default Experience