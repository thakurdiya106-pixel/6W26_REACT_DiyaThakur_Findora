import { Link } from 'react-router-dom';
export default function ReportFoundItems() {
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
                             <h1>Report Found Items</h1>
                            <ul>
                                <li>
                                    <Link to="/items/reportfound">Report Found Items</Link>
                                </li>
                                <li> / Browse Found Items</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START FOUND ITEMS */}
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
                                        alt="Found Item"
                                    />
                                    <span>Electronics</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Black HP Laptop
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Central Library
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 10 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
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
                                        alt="Found Item"
                                    />
                                    <span>ID Card</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Student ID Card
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Block A
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 09 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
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
                                        alt="Found Item"
                                    />
                                    <span>Water Bottle</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Blue Milton Bottle
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> College Cafeteria
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 08 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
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
                                        alt="Found Item"
                                    />
                                    <span>Backpack</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Grey Wildcraft Backpack
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Computer Lab
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 11 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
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
                                        alt="Found Item"
                                    />
                                    <span>Keys</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Bike Keys with Red Keychain
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Parking Area
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 12 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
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
                                        alt="Found Item"
                                    />
                                    <span>Mobile Phone</span>
                                </div>

                                <h4>
                                    <a href="#">
                                        Samsung Galaxy Smartphone
                                    </a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Auditorium
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> 13 July 2026
                                </p>

                                <div className="price">
                                    <Link to="/claim-item" className="btn_one">
                                        Claim Item
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                    {/* END ROW */}
                </div>
                {/* END CONTAINER */}
            </section>
            {/* END FOUND ITEMS */}
        </>

    </>

    )
}

