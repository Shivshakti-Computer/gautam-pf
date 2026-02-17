import myImg from "../assets/images/myimg.png";

export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-text">
                <h1>
                    <span className="strong">
                        <span className="span1">H</span>i,
                    </span>
                    <span className="highlight"> I'm A.Gautam :)</span>
                </h1>

                <p className="desc">
                    I specialize in developing high-conversion websites that drive increased lead generation and sales.
                </p>

                <div className="skill-icons">
                    <i className="devicon-html5-plain colored"></i>
                    <i className="devicon-css3-plain colored"></i>
                    <i className="devicon-javascript-plain colored"></i>
                    <i className="devicon-mongodb-plain colored"></i>
                </div>
            </div>

            <div className="hero-image-container">
                <div className="image-wrapper">
                    <img src={myImg} alt="Profile" className="rounded-image" />
                </div>
            </div>
        </section>
    );
}
