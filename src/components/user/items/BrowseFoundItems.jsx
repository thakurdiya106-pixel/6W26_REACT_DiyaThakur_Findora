import { Link } from 'react-router-dom';
export default function BrowseFoundItems() {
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
                            <h1>Browse Found Items</h1>
                            <ul>
                                <li>
                                    <Link to="items/Browsefound">Browse Found Items</Link>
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

                        {/* ITEM 1 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/1.png"
                                        className="img-fluid"
                                        alt="Laptop Charger"
                                    />
                                    <span>Electronics</span>
                                </div>

                                <h4>
                                    <a href="#">Laptop Charger</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Central Library
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 10 July 2026
                                </p>

                                <div className="price">
                                    Status : Available
                                </div>
                            </div>
                        </div>

                        {/* ITEM 2 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/2.png"
                                        className="img-fluid"
                                        alt="College ID Card"
                                    />
                                    <span>ID Card</span>
                                </div>

                                <h4>
                                    <a href="#">College Identity Card</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Computer Block
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 12 July 2026
                                </p>

                                <div className="price">
                                    Status : Available
                                </div>
                            </div>
                        </div>

                        {/* ITEM 3 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/3.png"
                                        className="img-fluid"
                                        alt="Black Wallet"
                                    />
                                    <span>Accessories</span>
                                </div>

                                <h4>
                                    <a href="#">Black Wallet</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Cafeteria
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 08 July 2026
                                </p>

                                <div className="price">
                                    Status : Claimed
                                </div>
                            </div>
                        </div>

                        {/* ITEM 4 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/4.png"
                                        className="img-fluid"
                                        alt="Calculator"
                                    />
                                    <span>Stationery</span>
                                </div>

                                <h4>
                                    <a href="#">Scientific Calculator</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Examination Hall
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 15 July 2026
                                </p>

                                <div className="price">
                                    Status : Available
                                </div>
                            </div>
                        </div>

                        {/* ITEM 5 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/5.png"
                                        className="img-fluid"
                                        alt="Water Bottle"
                                    />
                                    <span>Personal Item</span>
                                </div>

                                <h4>
                                    <a href="#">Water Bottle</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Sports Complex
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 14 July 2026
                                </p>

                                <div className="price">
                                    Status : Available
                                </div>
                            </div>
                        </div>

                        {/* ITEM 6 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/course/6.png"
                                        className="img-fluid"
                                        alt="Data Structures Book"
                                    />
                                    <span>Books</span>
                                </div>

                                <h4>
                                    <a href="#">Data Structures Book</a>
                                </h4>

                                <p>
                                    <span className="ti-location-pin"></span> Found at: Reading Hall
                                </p>

                                <p>
                                    <span className="ti-calendar"></span> Found on: 11 July 2026
                                </p>

                                <div className="price">
                                    Status : Available
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* END FOUND ITEMS */}
        </>

    </>)
}