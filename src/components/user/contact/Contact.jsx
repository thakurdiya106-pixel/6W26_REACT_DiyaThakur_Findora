import { Link } from "react-router-dom"
export default function Contact() {
    return (<>

        <>
            {/* START SECTION TOP */}
            <section className="section-top">
                <div className="container">
                    <div className="col-lg-10 offset-lg-1 text-center">
                        <div
                            className="section-top-title wow fadeInRight"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <h1>Contact Us</h1>
                            <ul>
                                <li>
                                    <Link to="/contact">Contact</Link>
                                </li>
                                <li> / Contact Us</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START ADDRESS */}
            <section className="address_area section-padding">
                <div className="container">
                    <div className="row text-center">

                        {/* Address */}
                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.1s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_one">
                                <i className="ti-map" />
                                <h4>Campus Address</h4>
                                <p>
                                    ABC University
                                    <br />
                                    Jalandhar, Punjab, India
                                </p>
                            </div>
                        </div>

                        {/* Contact */}
                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_two">
                                <i className="ti-mobile" />
                                <h4>Student Help Desk</h4>
                                <p>+91 98765 43210</p>
                                <p>+91 91234 56789</p>
                            </div>
                        </div>

                        {/* Email */}
                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_three">
                                <i className="ti-email" />
                                <h4>Email Support</h4>
                                <p>support@findora.com</p>
                                <p>admin@findora.com</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* END ADDRESS */}

            {/* CONTACT */}
            <div id="contact" className="contact_area section-padding">
                <div className="container">
                    <div className="row">

                        {/* Contact Form */}
                        <div
                            className="col-lg-7 col-sm-12 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="section-title">
                                <h2>We're Here to Help</h2>
                                <p>
                                    Have questions about a lost item, found item, or your Findora
                                    account? Fill out the form below and our support team will
                                    assist you as soon as possible.
                                </p>
                            </div>

                            <div className="contact">
                                <form className="form">

                                    <div className="row">

                                        <div className="form-group col-md-6">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter your full name"
                                                required
                                            />
                                        </div>

                                        <div className="form-group col-md-6">
                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Subject</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter subject"
                                                required
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Describe Your Query</label>
                                            <textarea
                                                rows={6}
                                                className="form-control"
                                                placeholder="Write your message here..."
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-md-12 text-center">
                                            <button
                                                type="submit"
                                                className="btn_one"
                                            >
                                                Submit Query
                                            </button>
                                        </div>

                                    </div>

                                </form>
                            </div>
                        </div>

                        {/* Google Map */}
                        <div
                            className="col-lg-5 col-sm-12 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="map">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.957183635167!2d-74.00402768559431!3d40.71895904512855!2m3!1f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598a1316e7a7%3A0x47bb20eb6074b3f0!2sNew%20Work%20City%20(CLOSED)!5e0!3m2!1sen!2sin!4v1600305497356!5m2!1sen!2sin"
                                    style={{ border: 0, width: "100%", height: "450px" }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Findora Location"
                                ></iframe>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* END CONTACT */}
        </>

    </>)
}