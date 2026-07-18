import { Link } from "react-router-dom";
export default function VerifyOwnershipClaims() {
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
                            <h1>Verify Ownership Claims</h1>

                            <p className="mt-3">
                                Review ownership requests submitted by students. Verify the uploaded
                                proof carefully before approving or rejecting the claim.
                            </p>

                            <ul>
                                <li>
                                    <Link to="claims/verify">VerifyOwnershipClaims</Link>
                                </li>
                                <li> / Verify Ownership Claims</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START CLAIM SUMMARY */}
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
                                <i className="ti-user" />
                                <h4>Claimant</h4>

                                <p>
                                    Divya Thakur
                                    <br />
                                    B.Tech CSE - 2nd Year
                                </p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_two">
                                <i className="ti-briefcase" />
                                <h4>Claimed Item</h4>

                                <p>Black Backpack</p>
                                <p>Category : Bags</p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_three">
                                <i className="ti-check-box" />
                                <h4>Verification Status</h4>

                                <p>Pending Verification</p>
                                <p>Waiting for Admin Review</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* END CLAIM SUMMARY */}

            <form className="form">
                <div className="row">

                    <div className="form-group col-md-6">
                        <label>Student Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Divya Thakur"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Student Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value="divya@gmail.com"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Item Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Black Backpack"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Category</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Bags"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Lost Date</label>
                        <input
                            type="text"
                            className="form-control"
                            value="18 July 2026"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Claim Date</label>
                        <input
                            type="text"
                            className="form-control"
                            value="22 July 2026"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-12">
                        <label>Claim Description</label>
                        <textarea
                            rows={5}
                            className="form-control"
                            readOnly
                            defaultValue={
                                `This black backpack belongs to me.
It contains my laptop charger, DBMS notebook,
college ID card, and personal stationery.
I have also uploaded my college ID as proof
of ownership.`
                            }
                        />
                    </div>

                    <div className="form-group col-md-12">
                        <label>Uploaded Proof</label>
                        <input
                            type="text"
                            className="form-control"
                            value="College ID Card.pdf"
                            readOnly
                        />
                    </div>

                    <div className="col-md-12 text-center">
                        <button
                            type="button"
                            className="btn_one"
                        >
                            Verify Claim
                        </button>
                    </div>

                </div>
            </form>

            <div className="map">
                <div
                    style={{
                        border: "2px dashed #dcdcdc",
                        borderRadius: "10px",
                        padding: "30px",
                        textAlign: "center",
                        background: "#f8f9fa",
                        minHeight: "420px"
                    }}
                >
                    <i
                        className="ti-image"
                        style={{
                            fontSize: "70px",
                            color: "#4b57d6",
                            marginBottom: "20px"
                        }}
                    />

                    <h4>Uploaded Proof Preview</h4>

                    <p className="mt-3">
                        The student has uploaded a proof of ownership for verification.
                    </p>

                    <img
                        src="assets/img/proof/proof.jpg"
                        alt="Proof Preview"
                        className="img-fluid"
                        style={{
                            maxHeight: "220px",
                            marginTop: "20px",
                            borderRadius: "8px"
                        }}
                    />

                    <div style={{ marginTop: "25px" }}>
                        <p>
                            <strong>Proof Type:</strong> College ID Card
                        </p>

                        <p>
                            <strong>Verification Status:</strong>
                            <span style={{ color: "#ff9800", fontWeight: "bold" }}>
                                {" "}
                                Pending
                            </span>
                        </p>

                        <button
                            type="button"
                            className="btn_one"
                            style={{ marginTop: "15px" }}
                        >
                            View Full Proof
                        </button>
                    </div>
                </div>
            </div>
        </>
    </>)
}