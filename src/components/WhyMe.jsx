export default function WhyMe() {
    return (
        <section className="why-me-section">
            <div className="why-me-container">

                <div className="why-left">
                    <h2>Why Choose Me?</h2>

                    <p className="highlight">
                        My code is the tool. Your business growth is the goal.
                    </p>

                    <ul className="why-list">
                        <li>
                            <div className="icon-circle"><i className="fas fa-check"></i></div>
                            <div>
                                <strong>Speed:</strong>
                                <span>I deliver projects on time.</span>
                            </div>
                        </li>

                        <li>
                            <div className="icon-circle"><i className="fas fa-check"></i></div>
                            <div>
                                <strong>Quality:</strong>
                                <span>Clean maintainable code.</span>
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="why-right">
                    <div className="glass-card-visual">
                        <div className="gem-container">
                            <i className="fas fa-gem animated-gem"></i>
                        </div>
                        <h3>Premium Quality</h3>
                        <p>Guaranteed.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
