import { Link } from "react-router-dom";
export default function TrackClaimStatus() {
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
                            <h1>Track Claim Status</h1>
                            <ul>
                                <li>
                                    <Link to="/items/trackstatus">Track Claim Status</Link>
                                </li>
                                <li> / Track Claim Status</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START CLAIM STATUS */}
            <section className="home_course section-padding">
                <div className="container">
                    <div className="row">

                        {/* CARD 1 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/1.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Pending</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Black Wallet
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM001
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 12 July 2026
                                </p>

                                <div className="price">
                                    Status : Pending Verification
                                </div>

                            </div>
                        </div>

                        {/* CARD 2 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/2.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Approved</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        College ID Card
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM002
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 10 July 2026
                                </p>

                                <div className="price">
                                    Status : Approved
                                </div>

                            </div>
                        </div>

                        {/* CARD 3 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/3.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Rejected</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Blue Backpack
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM003
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 08 July 2026
                                </p>

                                <div className="price">
                                    Status : Rejected
                                </div>

                            </div>
                        </div>

                        {/* CARD 4 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/4.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Pending</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Samsung Galaxy Buds
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM004
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 13 July 2026
                                </p>

                                <div className="price">
                                    Status : Pending Verification
                                </div>

                            </div>
                        </div>

                        {/* CARD 5 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/5.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Approved</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        HP Laptop Charger
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM005
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 09 July 2026
                                </p>

                                <div className="price">
                                    Status : Approved
                                </div>

                            </div>
                        </div>

                        {/* CARD 6 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/6.png"
                                        className="img-fluid"
                                        alt="Claim Status"
                                    />
                                    <span>Rejected</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Scientific Calculator
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-user"></span> Claim ID : #CLM006
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Claimed On : 05 July 2026
                                </p>

                                <div className="price">
                                    Status : Rejected
                                </div>

                            </div>
                        </div>

                    </div>
                    {/* END ROW */}
                </div>
                {/* END CONTAINER */}
            </section>
            {/* END CLAIM STATUS */}
        </>

    </>)
}