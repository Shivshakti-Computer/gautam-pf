export default function About() {
    return (
        <section id="about" className="about-section">
            <div className="section-header">
                <h2>About / Working</h2>
                <p>My education, internship journey, and technical skills</p>
            </div>

            <div className="timeline-container">

                <div className="timeline-column">
                    <h3><i className="fas fa-graduation-cap"></i> Education</h3>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">Sep 2021 – June 2025</span></div>
                        <h4>B.Tech CSE</h4>
                        <p className="subtitle">Amity University, Raipur</p>
                        <p>GPA: 7.2</p>
                    </div>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">2019 – 2020</span></div>
                        <h4>12th Grade</h4>
                        <p className="subtitle">Shri Shankara Sr. Sec School, Raipur</p>
                    </div>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">2017 – 2018</span></div>
                        <h4>10th Grade</h4>
                        <p className="subtitle">Adarsh Vidyalaya, Raipur</p>
                    </div>
                </div>

                <div className="timeline-column">
                    <h3><i className="fas fa-briefcase"></i> Experience</h3>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">May 2025 – August 2025</span></div>
                        <h4>Digital i360</h4>
                        <p className="subtitle">Frontend Developer</p>
                        <p>Gachibowli, Hyderabad</p>
                    </div>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">Jan 2025 – May 2025</span></div>
                        <h4>Janki Institute of Technology</h4>
                        <p className="subtitle">Frontend Developer</p>
                        <p>Raipur, C.G.</p>
                    </div>

                    <div className="timeline-card">
                        <div className="card-header"><span className="tag">Jul – Aug 2024</span></div>
                        <h4>Bhilai Steel Plant</h4>
                        <p className="subtitle">Data Analysis Intern</p>
                        <p>Bhilai, Durg</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
