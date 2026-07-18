import { Link } from 'react-router-dom';

export default function ReportLostItems() {
    return (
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
                            <h1>LOST ITEMS PAGE</h1>
                            <ul>
                                <li>
                                    {/* Fixed: Replaced <a> with React Router <Link> */}
                                    <Link to="/items/reportlost">Report Lost Items</Link>
                                </li>
                                <li>Lost Items</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START LOST ITEMS GALLERY */}
            <section className="home_course section-padding">
                <div className="container">
                    <div className="row">
                        
                        {/* Item Card 1 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/items/wallet.png" 
                                        className="img-fluid"
                                        alt="lost-item"
                                    />
                                    <span>Electronics</span>
                                </div>
                                <h4>
                                    <Link to="/items/lost/1">
                                        iPhone 13 Pro Max - Black color with leather case
                                    </Link>
                                </h4>
                                <p>
                                    <span className="ti-location-pin"> </span> Lost at: Campus Cafeteria
                                </p>
                                <p>
                                    <span className="ti-alarm-clock"> </span> Date: July 10, 2026
                                </p>
                                <div className="price" style={{ color: '#d9534f' }}>Status: Unclaimed</div>
                            </div>
                        </div>

                        {/* Item Card 2 */}
                        <div className="col-lg-4 col-sm-6 col-xs-12">
                            <div className="single_course">
                                <div className="single_c_img">
                                    <img
                                        src="assets/img/items/keys.png"
                                        className="img-fluid"
                                        alt="lost-item"
                                    />
                                    <span>Personal Items</span>
                                </div>
                                <h4>
                                    <Link to="/items/lost/2">
                                        Bunch of keys with a blue keychain
                                    </Link>
                                </h4>
                                <p>
                                    <span className="ti-location-pin"> </span> Lost at: Block B Auditorium
                                </p>
                                <p>
                                    <span className="ti-alarm-clock"> </span> Date: July 08, 2026
                                </p>
                                <div className="price" style={{ color: '#d9534f' }}>Status: Unclaimed</div>
                            </div>
                        </div>

                        {/* Repeat similar blocks for other lost items... */}

                    </div>
                </div>
            </section>
        </>
    );
}