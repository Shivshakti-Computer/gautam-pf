export default function Skills() {
    return (
        <section id="skills" className="skill-section">
            <div className="section-header">
                <h2><i className="fas fa-code"></i> Skills</h2>
            </div>

            <div className="skills-marquee">
                <div className="skills-track">

                    <div className="skill-card">
                        <div className="circle-pulse"></div>
                        <i className="fab fa-react skill-icon"></i>
                        <strong>MERN Stack</strong>
                        <p>(MongoDB, Express.js, React.js, Node.js)</p>
                    </div>

                    <div className="skill-card">
                        <div className="circle-pulse"></div>
                        <i className="fab fa-python skill-icon"></i>
                        <strong>Python</strong>
                        <p><em>(Basics)</em></p>
                    </div>

                    <div className="skill-card">
                        <div className="circle-pulse"></div>
                        <i className="fas fa-cloud skill-icon"></i>
                        <strong>Salesforce Trainee</strong>
                    </div>

                    <div className="skill-card">
                        <div className="circle-pulse"></div>
                        <i className="fab fa-git-alt skill-icon"></i>
                        <strong>Git & GitHub</strong>
                    </div>

                </div>
            </div>
        </section>
    );
}
