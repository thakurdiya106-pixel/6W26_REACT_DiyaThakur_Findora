import { Link } from 'react-router-dom'


export default function Header() {
  return (<>


    <>
      {/* START NAVBAR */}
      <div id="navigation" className="navbar-light bg-faded site-navigation"

        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 9999,
          backgroundColor: "#fff",
        }}
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-20 align-self-center">
              {/* <div className="site-logo">
                <Link to="/home">
                  <img src="assets/img/logo.png" alt="" />
                </Link>
              </div> */}
              <div className="site-logo">
                <Link
                  to="/home"
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <h2
                    style={{
                      margin: 0,
                      color: "#2E5BFF",
                      fontWeight: "900",
                      fontSize: "36px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <i
                      className="bi bi-search-heart-fill"
                      style={{
                        fontSize: "32px",
                        color: "#2E5BFF",
                      }}
                    ></i>

                    Findora
                  </h2>
                </Link>
              </div>
            </div>
            {/*- END Col */}
            <div className="col-60 d-flex">
              <nav id="main-menu">
                <ul>
                  <li>
                    <Link to="home">Home</Link>
                  </li>
                  <li>
                    <Link to="about">About</Link>
                  </li>

                  <li className="menu-item-has-children">
                    <Link to="">Items</Link>
                    <ul>
                      <li>
                        <Link to="/items/reportfound">FoundItems</Link>
                      </li>
                      <li>
                        <Link to="/items/reportlost">LostItems</Link>
                      </li>
                      <li>
                        <Link to="/items/browsefound">BrowseFoundItems</Link>
                      </li>
                      <li>
                        <Link to="/items/claimfound">ClaimFoundItems</Link>
                      </li>
                      <li>
                        <Link to="/items/addproof">AddProof</Link>
                      </li>
                      <li>
                        <Link to="/items/trackstatus">TrackClaimStatus</Link>
                      </li>

                    </ul>
                  </li>
                  <li>
                    <Link to="/dashboard">Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/profile">Profile</Link>
                  </li>
                  <li className="menu-item-has-children">
                    <Link to="">Report</Link>
                    <ul>
                      <li>
                        <Link to="viewmylostreports">ViewMyLostReports</Link>
                      </li>
                      <li>
                        <Link to="viewmyfoundreports">ViewMyFoundReports</Link>
                      </li>
                    </ul>
                  </li>

                  <li>
                    <Link to="/contact">Contact</Link>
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
