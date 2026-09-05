function Newsletter() {
    return (
        <section className="newsletter" id="contact">

            <h2>Stay Updated</h2>

            <p>
                Subscribe to get the latest job opportunities
                and career updates.
            </p>

            <div className="newsletter-box">

                <input
                    type="email"
                    placeholder="Enter your email"
                />

                <button id="subscribeBtn">
                    Subscribe
                </button>

            </div>

        </section>
    );
}

export default Newsletter;