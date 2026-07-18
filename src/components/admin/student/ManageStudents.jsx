import { Link } from "react-router-dom";
export default function ManageStudents() {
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
                            <h1>Manage Students</h1>

                            <p className="mt-3">
                                View, manage and monitor all registered students on the Findora
                                platform. The administrator can access student details, verify
                                accounts, and maintain an organized database.
                            </p>

                            <ul>
                                <li>
                                    <Link to="manage/students">ManageStudents</Link>
                                </li>
                                <li> / Manage Students</li>
                            </ul>
                        </div>
                        {/* //.HERO-TEXT */}
                    </div>
                    {/* END COL */}
                </div>
                {/* END CONTAINER */}
            </section>
            {/* END SECTION TOP */}

            {/* Student 1 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/1.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>B.Tech CSE</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Divya Thakur</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU001
                    </p>

                    <p>
                        <span className="ti-email"></span> divya@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

            {/* Student 2 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/2.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>B.Tech IT</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Rahul Sharma</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU002
                    </p>

                    <p>
                        <span className="ti-email"></span> rahul@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

            {/* Student 3 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/3.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>BCA</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Priya Verma</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU003
                    </p>

                    <p>
                        <span className="ti-email"></span> priya@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

            {/* Student 4 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/4.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>B.Tech ECE</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Aman Gupta</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU004
                    </p>

                    <p>
                        <span className="ti-email"></span> aman@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

            {/* Student 5 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/5.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>B.Tech Mechanical</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Neha Singh</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU005
                    </p>

                    <p>
                        <span className="ti-email"></span> neha@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

            {/* Student 6 */}
            <div className="col-lg-4 col-sm-6 col-xs-12">
                <div className="single_course">
                    <div className="single_c_img">
                        <img
                            src="assets/img/course/6.png"
                            className="img-fluid"
                            alt="student"
                        />
                        <span>MCA</span>
                    </div>

                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />
                    <i className="fa fa-user" />

                    <h4>
                        <a href="#">Rohan Kapoor</a>
                    </h4>

                    <p>
                        <span className="ti-id-badge"></span> Student ID : STU006
                    </p>

                    <p>
                        <span className="ti-email"></span> rohan@gmail.com
                    </p>

                    <div className="price">Status : Active</div>
                </div>
            </div>

        </>
    </>)
}