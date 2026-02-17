export default function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-background-text">CONTACT</div>

            <div className="contact-content">

                <div className="contact-left">
                    <button className="contact-badge">Contact</button>
                    <h2>Get in touch</h2>
                    <p>Have questions or ready to transform your business?</p>
                </div>

                <div className="contact-right">
                    <form className="contact-form">
                        <input type="text" placeholder="Name" name="name" required />
                        <input type="email" placeholder="Email" name="email" required />
                        <textarea placeholder="Message" name="message" required></textarea>
                        <button type="submit">Submit</button>
                        <div className="thank-you-msg">🎉 Thank you! Message sent.</div>
                    </form>
                </div>

            </div>
        </section>
    );
}
