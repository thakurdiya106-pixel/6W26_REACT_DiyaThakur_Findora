import { Link } from "react-router-dom";
export default function AddProof() {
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
                            <h1>Add Supporting Proof</h1>
                            <ul>
                                <li>
                                    <a href="/items/addproof">Add Proof</a>
                                </li>
                                <li> / Add Proof</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START ITEM DETAILS */}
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
                                <i className="ti-check-box" />
                                <h4>Claim Status</h4>
                                <p>Pending Verification</p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_three">
                                <i className="ti-time" />
                                <h4>Submission Deadline</h4>
                                <p>Within 7 Days</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* END ITEM DETAILS */}

            {/* START PROOF FORM */}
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
                                            <label>Upload College ID</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Upload Purchase Receipt (Optional)</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>
                                        <div className="form-group col-md-12">
                                            <label>Upload Another Supporting Document</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="form-group col-md-12">
                                            <label>Additional Notes</label>
                                            <textarea
                                                rows={6}
                                                className="form-control"
                                                placeholder="Provide any additional information that can help the admin verify your ownership."
                                                defaultValue={""}
                                            />
                                        </div>

                                        <div className="col-md-12 text-center">
                                            <button
                                                type="submit"
                                                className="btn_one"
                                            >
                                                Upload Proof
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
                                    <span>Claim Verification</span>
                                </div>

                                <h4>Proof Submission Guidelines</h4>

                                <p>
                                    <strong>Accepted Files:</strong> JPG, PNG, PDF
                                </p>

                                <p>
                                    <strong>Maximum File Size:</strong> 5 MB
                                </p>

                                <p>
                                    <strong>Verification Time:</strong> 1 - 3 Working Days
                                </p>

                                <p>
                                    <strong>Privacy:</strong> Uploaded documents are securely stored and visible only to authorized administrators.
                                </p>

                                <div className="price">
                                    ✔ Upload clear and genuine documents to speed up the verification process.
                                </div>

                            </div>
                        </div>

                    </div>
                    {/* END ROW */}
                </div>
                {/* END CONTAINER */}
            </div>
            {/* END PROOF FORM */}
        </>

    </>)
}