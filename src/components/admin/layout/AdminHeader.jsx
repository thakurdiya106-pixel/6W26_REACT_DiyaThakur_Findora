 import { Link } from "react-router-dom";
export default function AdminHeader() {
    return (<>

        <>
            {/* START NAVBAR */}
            <div
                id="navigation"
                className="navbar-light bg-faded site-navigation navigation2"
            >
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-20 align-self-center">
                            <div className="site-logo">
                                <a href="index.html">
                                    <img src="assets/img/logo.png" alt="" />
                                </a>
                            </div>
                        </div>
                        {/*- END Col */}
                        <div className="col-60 d-flex">
                            <nav id="main-menu">
                                <ul>
                                    <li className="menu-item-has-children">
                                        <a href="#">Home</a>
                                        <ul>
                                          
                                        </ul>
                                    </li>
                                    <li>
                                        <a href="about.html">About</a>
                                    </li>
                                    <li>
                                        <a href="about.html">About</a>
                                    </li>
                                    <li>
                                        <a href="about.html">About</a>
                                    </li>
                                    <li className="menu-item-has-children">
                                        <a href="course.html">Course</a>
                                        <ul>
                                            <li>
                                                <a href="course.html">Course</a>
                                            </li>
                                            <li>
                                                <a href="course_details.html">Course Details</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li className="menu-item-has-children">
                                        <a href="#">Pages</a>
                                        <ul>
                                            <li>
                                                <a href="instructor.html">Instructor</a>
                                            </li>
                                            <li>
                                                <a href="ins_details.html">Instructor Details</a>
                                            </li>
                                            <li>
                                                <a href="pricing.html">Pricing Plan</a>
                                            </li>
                                            <li>
                                                <a href="faq.html">Faq Page</a>
                                            </li>
                                            <li>
                                                <a href="404.html">404</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li className="menu-item-has-children">
                                        <a href="blog.html">Blog</a>
                                        <ul>
                                            <li>
                                                <a href="blog.html">Blog</a>
                                            </li>
                                            <li>
                                                <a href="blog_single.html">Blog Details</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <a href="contact.html">Contact</a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        {/*- END Col */}
                        <div className="col-20 d-none d-xl-block text-end align-self-center">
                            <a href="#" className="header-btn">
                                Sign In
                            </a>
                            <a href="contact.html" className="btn_one">
                                Sign Up
                            </a>
                        </div>
                        {/*- END Col */}
                        <ul className="mobile_menu">
                            <li>
                                <a href="#">Home</a>
                                <ul className="sub-menu">
                                    <li>
                                        <a href="index.html">Home 01</a>
                                    </li>
                                    <li>
                                        <a href="index2.html">Home 02</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="about.html">About</a>
                            </li>
                            <li>
                                <a href="#">Course</a>
                                <ul className="sub-menu">
                                    <li>
                                        <a href="course.html">Course</a>
                                    </li>
                                    <li>
                                        <a href="course_details.html">Course Deails</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="#">Pages</a>
                                <ul className="sub-menu">
                                    <li>
                                        <a href="instructor.html">Instructor</a>
                                    </li>
                                    <li>
                                        <a href="ins_details.html">Instructor Details</a>
                                    </li>
                                    <li>
                                        <a href="pricing.html">Pricing Plan</a>
                                    </li>
                                    <li>
                                        <a href="faq.html">Faq Page</a>
                                    </li>
                                    <li>
                                        <a href="404.html">404</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="blog.html">Blog</a>
                                <ul className="sub-menu">
                                    <li>
                                        <a href="blog.html">Blog</a>
                                    </li>
                                    <li>
                                        <a href="blog_single.html">Blog Details</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="contact.html">Contact</a>
                            </li>
                        </ul>
                    </div>
                    {/*- END ROW */}
                </div>
                {/*- END CONTAINER */}
            </div>
            {/* END NAVBAR */}
        </>


    </>)
}