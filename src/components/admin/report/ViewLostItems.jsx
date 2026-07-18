import { Link } from "react-router-dom";
export default function ViewLostItems() {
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
                            <h1>View Lost Items</h1>

                            <p className="mt-3">
                                View all lost item reports submitted by students. Monitor reported
                                items, verify information, and manage the lost items database
                                efficiently.
                            </p>

                            <ul>
                                <li>
                                    <Link to="report/lost">ViewLostItems</Link>
                                </li>
                                <li> / View Lost Items</li>
                            </ul>
                        </div>
                        {/* //.HERO-TEXT */}
                    </div>
                    {/* END COL */}
                </div>
                {/* END CONTAINER */}
            </section>
            {/* END SECTION TOP */}

            {/* Lost Item 1 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/1.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>Bags</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">Black Backpack</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Divya Thakur
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : Central Library
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>

            {/* Lost Item 2 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/2.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>Electronics</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">Samsung Galaxy Phone</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Rahul Sharma
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : CSE Block
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>

            {/* Lost Item 3 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/3.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>ID Cards</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">College ID Card</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Priya Verma
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : Cafeteria
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>

            {/* Lost Item 4 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/4.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>Water Bottles</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">Steel Water Bottle</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Aman Gupta
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : Sports Complex
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>

            {/* Lost Item 5 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/5.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>Books</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">DBMS Notebook</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Neha Singh
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : Computer Lab
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>

            {/* Lost Item 6 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/6.png"
                            className="img-fluid"
                            alt="Lost Item"
                        />
                        <span>Keys</span>
                    </div>

                    <i className="fa fa-map-marker" />
                    <i className="fa fa-calendar" />
                    <i className="fa fa-user" />
                    <i className="fa fa-folder" />
                    <i className="fa fa-exclamation-circle" />

                    <h4>
                        <a href="#">Hostel Room Keys</a>
                    </h4>

                    <p>
                        <span className="ti-user"></span> Reported By : Rohan Kapoor
                    </p>

                    <p>
                        <span className="ti-location-pin"></span> Lost At : Hostel Block A
                    </p>

                    <div className="price">Status : Pending</div>
                </div>
            </div>
        </>
    </>)
}