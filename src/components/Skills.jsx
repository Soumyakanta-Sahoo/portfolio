function Skills(){

const skills = {
    Programming:["Python","C++","JavaScript","SQL"],
    MachineLearning:["Pandas","NumPy","Scikit-learn","Random Forest","XGBoost"],
    WebDevelopment:["HTML","CSS","MySQL"],
    Tools:["GitHub","Postman","Jupyter Notebook","Google Colab","VS Code"]
}

return(

    <section id="skills">

    <div className="container">

    <h2 className="section-title">Skills</h2>

    <div className="skills-grid">

    {Object.entries(skills).map(([category,list],index)=>(

    <div className="skill-card" key={index}>

    <h3>{category}</h3>

    <div className="skill-tags">

    {list.map((skill,i)=>(
        <span key={i}>{skill}</span>
    ))}

    </div>

    </div>

    ))}

    </div>

    </div>

    </section>

)

}

export default Skills