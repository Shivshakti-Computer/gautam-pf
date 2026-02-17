import alanati from "../assets/images/Alanatilogo.png";
import royal from "../assets/images/image.png";
import proser from "../assets/images/proser.png";

export default function Portfolio() {
    return (
        <section id="portfolio" className="portfolio-section">
            <div className="section-header">
                <h2><i className="fas fa-briefcase"></i> My Work</h2>
                <p>Recent projects delivering real value</p>
            </div>

            <div className="portfolio-grid">

                <div className="project-card">
                    <div className="card-image">
                        <img src={alanati} alt="Alanati" />
                    </div>
                    <div className="card-content">
                        <h3>Alanati</h3>
                        <p>Fullstack business automation solution.</p>
                    </div>
                </div>

                <div className="project-card">
                    <div className="card-image">
                        <img src={royal} alt="Royal India Trails" />
                    </div>
                    <div className="card-content">
                        <h3>Royal India Trails</h3>
                        <p>Travel platform showcasing heritage of India.</p>
                    </div>
                </div>

                <div className="project-card">
                    <div className="card-image">
                        <img src={proser} alt="Proser" />
                    </div>
                    <div className="card-content">
                        <h3>Proser</h3>
                        <p>Professional service provider platform.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
