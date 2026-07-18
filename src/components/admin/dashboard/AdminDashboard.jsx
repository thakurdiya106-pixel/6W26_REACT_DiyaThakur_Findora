import { Link } from "react-router-dom";
export default function AdminDashboard() {
    return (<>

        {/* START HOME */}
        <section
            className="home_bg hb_height"
            style={{
                backgroundImage: "url(assets/img/bg/home-bg2.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center center",
            }}
        >
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-sm-12 col-xs-12">
                        <div className="hero-text-img2">
                            <img
                                src="assets/img/home-img1.png"
                                className="img-fluid"
                                alt="Admin Dashboard"
                            />
                        </div>
                    </div>

                    <div className="col-lg-6 col-sm-12 col-xs-12">
                        <div className="hero-text2 ht_top">
                            <h1>
                                <span>Findora</span> Admin Dashboard
                            </h1>

                            <p>
                                Welcome to the Findora Administration Panel. Manage students,
                                categories, lost & found items, ownership claims, and monitor all
                                campus activities from one centralized dashboard.
                            </p>
                        </div>

                        <div className="home_sb2">
                            <form className="banner_subs2">
                                <input
                                    type="text"
                                    className="form-control home_si2"
                                    placeholder="Search students, items or claims..."
                                />

                                <button type="button" className="subscribe__btn">
                                    Search <i className="fa fa-search" />
                                </button>
                            </form>
                        </div>

                        <div className="home_tag">
                            <span>Quick Access :</span>

                            <a href="#">Students, </a>
                            <a href="#">Categories, </a>
                            <a href="#">Lost Items, </a>
                            <a href="#">Claims</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* END HOME */}

        {/* START CATEGORY TWO */}
        <section className="category_two_area section-padding">
            <div className="container">
                <div className="section-title text-center">
                    <h2>Admin Quick Actions</h2>
                    <p>
                        Access all administrative functions from one place to efficiently
                        manage students, categories, lost & found items, ownership claims,
                        and monitor the overall Findora system.
                    </p>
                </div>

                <div className="row">

                    {/* Card 1 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.1s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat1.jpg" alt="" />
                            <span>Student Management</span>

                            <h4>
                                <a href="#">Manage Students</a>
                            </h4>

                            <p>
                                View all registered students, update their information,
                                and manage student accounts.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.2s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat2.jpg" alt="" />
                            <span>Category Management</span>

                            <h4>
                                <a href="#">Manage Categories</a>
                            </h4>

                            <p>
                                Create, edit, or remove item categories used
                                throughout the Findora portal.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.3s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat3.jpg" alt="" />
                            <span>Lost Items</span>

                            <h4>
                                <a href="#">View Lost Items</a>
                            </h4>

                            <p>
                                Review all reported lost items submitted by
                                students across the campus.
                            </p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.4s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat4.jpg" alt="" />
                            <span>Found Items</span>

                            <h4>
                                <a href="#">View Found Items</a>
                            </h4>

                            <p>
                                Browse all found items and monitor their
                                availability for students.
                            </p>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.5s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat5.jpg" alt="" />
                            <span>Ownership Claims</span>

                            <h4>
                                <a href="#">Verify Ownership Claims</a>
                            </h4>

                            <p>
                                Review proofs submitted by students before
                                confirming item ownership.
                            </p>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.6s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat6.jpg" alt="" />
                            <span>Claim Approval</span>

                            <h4>
                                <a href="#">Approve / Reject Claims</a>
                            </h4>

                            <p>
                                Approve genuine ownership requests or reject
                                invalid claims after verification.
                            </p>
                        </div>
                    </div>

                    {/* Card 7 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.7s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat7.jpg" alt="" />
                            <span>Item Status</span>

                            <h4>
                                <a href="#">Update Item Status</a>
                            </h4>

                            <p>
                                Update item status as Available, Claimed,
                                Returned, or Closed.
                            </p>
                        </div>
                    </div>

                    {/* Card 8 */}
                    <div
                        className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.8s"
                        data-wow-offset={0}
                    >
                        <div className="cat_list_two">
                            <img src="assets/img/cat8.jpg" alt="" />
                            <span>System Monitoring</span>

                            <h4>
                                <a href="#">Dashboard Reports</a>
                            </h4>

                            <p>
                                Monitor overall portal activity, reports,
                                claims, and student engagement.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* END CATEGORY TWO */}

        {/* START COUNTER */}
        <section className="count_area counter_feature">
            <div className="container">
                <div className="row">

                    {/* Total Students */}
                    <div className="col-lg-3 col-sm-6 col-xs-12">
                        <div className="single-counter">
                            <span className="ti-user sc_one" />
                            <h2 className="counter-num">120</h2>
                            <p>Total Students</p>
                        </div>
                    </div>

                    {/* Lost Items */}
                    <div className="col-lg-3 col-sm-6 col-xs-12">
                        <div className="single-counter">
                            <span className="ti-package sc_two" />
                            <h2 className="counter-num">48</h2>
                            <p>Lost Items Reported</p>
                        </div>
                    </div>

                    {/* Found Items */}
                    <div className="col-lg-3 col-sm-6 col-xs-12">
                        <div className="single-counter">
                            <span className="ti-briefcase sc_three" />
                            <h2 className="counter-num">35</h2>
                            <p>Found Items Reported</p>
                        </div>
                    </div>

                    {/* Pending Claims */}
                    <div className="col-lg-3 col-sm-6 col-xs-12">
                        <div className="single-counter">
                            <span className="ti-check-box sc_four" />
                            <h2 className="counter-num">12</h2>
                            <p>Pending Claims</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* END COUNTER */}

    </>)
}