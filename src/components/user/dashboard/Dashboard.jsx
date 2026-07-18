import { Link } from "react-router-dom";
 export default function Dashboard() {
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
                            <h1>Student Dashboard</h1>

                            <ul>
                                <li>
                                    <Link to="/dashboard">Dashboard</Link>
                                </li>
                                <li>/ Student Dashboard</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START DASHBOARD */}
            <section className="team_area section-padding">
                <div className="container">

                    <div className="section-title text-center">
                        <h2>Welcome to Findora Student Portal</h2>

                        <p>
                            Access all your lost and found services from one place.
                            Report lost or found items, browse available items,
                            manage your reports and keep track of your claim
                            requests quickly and securely.
                        </p>
                    </div>

                    <div className="row">

                        {/* CARD 1 */}
                        <div
                            className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.1s"
                            data-wow-offset={0}
                        >
                            <div className="our-team">

                                <div className="team-content">
                                    <img
                                        src="assets/img/team/team1.jpg"
                                        alt="Report Lost Item"
                                    />
                                </div>

                                <div className="team-prof">
                                    <h3>Report Lost Item</h3>

                                    <span>
                                        Submit details of your lost belongings
                                        and help others identify them.
                                    </span>
                                </div>

                                <div className="sth_det2">
                                    <span className="ti-file">
                                        <u>Lost Report</u>
                                    </span>

                                    <span className="ti-user">
                                        <u>Quick Access</u>
                                    </span>
                                </div>

                            </div>
                        </div>

                        {/* CARD 2 */}

                        <div
                            className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="our-team">

                                <div className="team-content">
                                    <img
                                        src="assets/img/team/team2.jpg"
                                        alt="Report Found Item"
                                    />
                                </div>

                                <div className="team-prof">

                                    <h3>Report Found Item</h3>

                                    <span>
                                        Report items you have found and help
                                        them reach their rightful owner.
                                    </span>

                                </div>

                                <div className="sth_det2">

                                    <span className="ti-file">
                                        <u>Found Report</u>
                                    </span>

                                    <span className="ti-user">
                                        <u>Quick Access</u>
                                    </span>

                                </div>

                            </div>
                        </div>
                            {/* CARD 3 */}
                        <div
                            className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="our-team">

                                <div className="team-content">
                                    <img
                                        src="assets/img/team/team3.jpg"
                                        alt="Browse Found Items"
                                    />
                                </div>

                                <div className="team-prof">

                                    <h3>Browse Found Items</h3>

                                    <span>
                                        Explore all found items reported by
                                        students and search for your belongings.
                                    </span>

                                </div>

                                <div className="sth_det2">

                                    <span className="ti-file">
                                        <u>Available Items</u>
                                    </span>

                                    <span className="ti-user">
                                        <u>Browse Now</u>
                                    </span>

                                </div>

                            </div>
                        </div>

                        {/* CARD 4 */}
                        <div
                            className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.4s"
                            data-wow-offset={0}
                        >
                            <div className="our-team">

                                <div className="team-content">
                                    <img
                                        src="assets/img/team/team4.jpg"
                                        alt="Student Profile"
                                    />
                                </div>

                                <div className="team-prof">

                                    <h3>My Profile</h3>

                                    <span>
                                        View and update your personal
                                        information whenever required.
                                    </span>

                                </div>

                                <div className="sth_det2">

                                    <span className="ti-file">
                                        <u>Student Profile</u>
                                    </span>

                                    <span className="ti-user">
                                        <u>Edit Details</u>
                                    </span>

                                </div>

                            </div>
                        </div>

                    </div>
                    {/* END ROW */}

                </div>
                {/* END CONTAINER */}
            </section>
            {/* END DASHBOARD */}
        </>
    );
}
