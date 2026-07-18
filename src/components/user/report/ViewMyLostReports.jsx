import { Link } from "react-router-dom";
export default function ViewMyLostReports() {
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
                            <h1>My Lost Reports</h1>
                            <ul>
                                <li>
                                    <Link to="viewmylostreports">ViewMyLostReports</Link>
                                </li>
                                <li> / My Lost Reports</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START LOST REPORTS */}
            <section className="home_course section-padding">
                <div className="container">
                    <div className="row">

                        {/* REPORT 1 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/1.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Searching</span>
                                </div>

                                <h4>
                                    <a href="#">Black Wallet</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: Library Block
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 12 July 2026
                                </p>

                                <div className="price">
                                    Status : Searching
                                </div>
                            </div>
                        </div>

                        {/* REPORT 2 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/2.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Matched</span>
                                </div>

                                <h4>
                                    <a href="#">College ID Card</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: CSE Department
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 10 July 2026
                                </p>

                                <div className="price">
                                    Status : Match Found
                                </div>
                            </div>
                        </div>

                        {/* REPORT 3 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/3.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Pending</span>
                                </div>

                                <h4>
                                    <a href="#">Blue Backpack</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: College Bus
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 8 July 2026
                                </p>

                                <div className="price">
                                    Status : Awaiting Match
                                </div>
                            </div>
                        </div>
                        {/* REPORT 4 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/4.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Searching</span>
                                </div>

                                <h4>
                                    <a href="#">Scientific Calculator</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: Physics Lab
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 5 July 2026
                                </p>

                                <div className="price">
                                    Status : Searching
                                </div>
                            </div>
                        </div>

                        {/* REPORT 5 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/5.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Found</span>
                                </div>

                                <h4>
                                    <a href="#">Samsung Earbuds</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: Auditorium
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 2 July 2026
                                </p>

                                <div className="price">
                                    Status : Found - Claim Required
                                </div>
                            </div>
                        </div>

                        {/* REPORT 6 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/6.png"
                                        className="img-fluid"
                                        alt="Lost Item"
                                    />
                                    <span>Returned</span>
                                </div>

                                <h4>
                                    <a href="#">College Notebook</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Lost at: Cafeteria
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Reported: 28 June 2026
                                </p>

                                <div className="price">
                                    Status : Successfully Returned
                                </div>
                            </div>
                        </div>

                    </div>
                    {/* END ROW */}
                </div>
                {/* END CONTAINER */}
            </section>
            {/* END LOST REPORTS */}
        </>

    </>)
}