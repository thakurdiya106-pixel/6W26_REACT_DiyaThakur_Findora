import { Link } from "react-router-dom";
export default function ClaimFoundItems() {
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
                            <h1>Claim Found Item</h1>
                            <ul>
                                <li>
                                    <a href="/items/claimfound">Claim Found Items</a>
                                    
                                    
                                </li>
                                <li> / Claim Found Item</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* ITEM DETAILS */}
            <section className="address_area section-padding">
                <div className="container">
                    <div className="row text-center">

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.1s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_one">
                                <i className="ti-package" />
                                <h4>Item Name</h4>
                                <p>Black Wallet</p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_two">
                                <i className="ti-location-pin" />
                                <h4>Found Location</h4>
                                <p>Central Library</p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_three">
                                <i className="ti-calendar" />
                                <h4>Date Found</h4>
                                <p>15 July 2026</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CLAIM FORM */}
            <div id="contact" className="contact_area section-padding">
                <div className="container">
                    <div className="row">

                        <div
                            className="col-lg-7 col-sm-12 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="contact">
                                <form className="form">

                                    <div className="row">

                                        <div className="form-group col-md-6">
                                            <label>Student Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter your full name"
                                            />
                                        </div>

                                        <div className="form-group col-md-6">
                                            <label>College Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Enter your college email"
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Contact Number</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter your contact number"
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Unique Identification</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Example: Contains my college ID and SBI debit card"
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Why do you believe this item belongs to you?</label>
                                            <textarea
                                                rows={6}
                                                className="form-control"
                                                placeholder="Describe any unique features or information that proves this item belongs to you."
                                                defaultValue={""}
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Upload Supporting Proof</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="col-md-12 text-center">
                                            <button
                                                type="submit"
                                                className="btn_one"
                                            >
                                                Submit Claim
                                            </button>
                                        </div>

                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* ITEM PREVIEW */}
                        <div
                            className="col-lg-5 col-sm-12 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="single_course">

                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/3.png"
                                        className="img-fluid"
                                        alt="Found Item"
                                    />
                                    <span>Accessories</span>
                                </div>

                                <h4>Black Wallet</h4>

                                <p>
                                    <strong>Found Location:</strong> Central Library
                                </p>

                                <p>
                                    <strong>Date Found:</strong> 15 July 2026
                                </p>

                                <p>
                                    <strong>Status:</strong> Available
                                </p>

                                <div className="price">
                                    Verify your ownership before submitting the claim.
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* END CLAIM FORM */}
        </>

    </>)
}