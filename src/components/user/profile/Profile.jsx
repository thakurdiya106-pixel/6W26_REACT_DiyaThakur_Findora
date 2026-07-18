import { Link } from 'react-router-dom';

export default function Profile() {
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
                            <h1>Student Profile</h1>

                            <ul>
                                <li>
                                    {/* Swapped <a> for <Link> to prevent full page reloads */}
                                    <Link to="/profile">Profile</Link>
                                </li>
                                <li> / Student Profile</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START STUDENT PROFILE */}
            <section className="template_agent section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-sm-12 col-xs-12">
                            <div className="single_agent">

                                {/* Profile Image */}
                                <div className="single_agent_image">
                                    {/* Added leading slash to secure absolute resolution */}
                                    <img
                                        src="/assets/img/team/team1.jpg" 
                                        className="img-fluid"
                                        alt="Student Profile"
                                    />
                                    <div className="text-center mt-3">
                                        <button className="btn_one">
                                            Change Profile Photo
                                        </button>
                                    </div>
                                </div>

                                {/* Profile Information */}
                                <div className="single_agent_content">
                                    <h4>Sana</h4>
                                    <h5>B.Tech Computer Science Student</h5>
                                    <p>
                                        Welcome to your Findora profile. Manage your personal
                                        information, update your details and keep track of your
                                        lost & found activities from one place.
                                    </p>

                                    <ul>
                                        <li>
                                            <i className="fa fa-envelope-o" /> sana@gmail.com
                                        </li>
                                        <li>
                                            <i className="fa fa-phone" /> +91 9876543210
                                        </li>
                                        <li>
                                            <i className="fa fa-graduation-cap" /> B.Tech CSE
                                        </li>
                                        <li>
                                            <i className="fa fa-book" /> Semester 5
                                        </li>
                                        <li>
                                            <i className="fa fa-id-card" /> Student ID : 23012345
                                        </li>
                                    </ul>
                                </div>

                                {/* Account Status */}
                                <div className="agent_social">
                                    <h4 className="text-center mb-4">Account Information</h4>
                                    <ul className="list-inline text-center">
                                        <li>
                                            <strong>Status</strong>
                                            <br />
                                            Active
                                        </li>
                                        <li>
                                            <strong>Account Type</strong>
                                            <br />
                                            Student
                                        </li>
                                        <li>
                                            <strong>Member Since</strong>
                                            <br />
                                            2026
                                        </li>
                                    </ul>
                                    <div className="text-center mt-4">
                                        <button className="btn_one">
                                            Edit Profile
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* END STUDENT PROFILE */}
        </>
    );
}
