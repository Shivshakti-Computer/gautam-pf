export default function Services() {
    return (
        <section id="services" className="services-section">
            <div className="section-header">
                <h2>Services I Offer</h2>
                <p>Turning complex problems into elegant digital solutions.</p>
            </div>

            <div className="services-grid">

                <div className="service-card">
                    <div className="icon-box"><i className="fas fa-laptop-code"></i></div>
                    <h3>Custom Web Development</h3>
                    <p>Tailor-made websites built with React & Node.js that are fast, secure, and scalable.</p>
                </div>

                <div className="service-card">
                    <div className="icon-box"><i className="fas fa-mobile-alt"></i></div>
                    <h3>Responsive Design</h3>
                    <p>Ensuring your site looks perfect on every device.</p>
                </div>

                <div className="service-card">
                    <div className="icon-box"><i className="fas fa-bullhorn"></i></div>
                    <h3>High-Conversion Landing Pages</h3>
                    <p>Designed to capture leads and increase sales.</p>
                </div>

            </div>
        </section>
    );
}
