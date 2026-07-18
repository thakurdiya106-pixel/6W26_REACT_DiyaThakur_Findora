import { Link } from "react-router-dom";
export default function UpdateItemStatus() {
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
                            <h1>Update Item Status</h1>

                            <p className="mt-3">
                                Update the current status of lost or found items after reviewing
                                ownership claims and completing the verification process.
                            </p>

                            <ul>
                                <li>
                                    <Link to="claims/update">UpdateItemStatus</Link>
                                </li>
                                <li> / Update Item Status</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* END SECTION TOP */}

            {/* START ITEM SUMMARY */}
            <section className="address_area section-padding">
                <div className="container">
                    <div className="row text-center">

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.1s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_one">
                                <i className="ti-package"></i>

                                <h4>Item</h4>

                                <p>
                                    Black Backpack
                                    <br />
                                    Category : Bags
                                </p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.2s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_two">
                                <i className="ti-loop"></i>

                                <h4>Current Status</h4>

                                <p>Found</p>
                                <p>Waiting For Update</p>
                            </div>
                        </div>

                        <div
                            className="col-lg-4 col-sm-4 col-xs-12 no-padding wow fadeInUp"
                            data-wow-duration="1s"
                            data-wow-delay="0.3s"
                            data-wow-offset={0}
                        >
                            <div className="single_address sa_three">
                                <i className="ti-user"></i>

                                <h4>Owner</h4>

                                <p>Divya Thakur</p>
                                <p>Claim Approved</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* END ITEM SUMMARY */}

            <form className="form">
                <div className="row">

                    <div className="form-group col-md-6">
                        <label>Item Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Black Backpack"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Category</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Bags"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Current Status</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Found"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>New Status</label>
                        <select className="form-control">
                            <option>Select Status</option>
                            <option>Pending</option>
                            <option>Lost</option>
                            <option>Found</option>
                            <option>Claimed</option>
                            <option>Returned</option>
                        </select>
                    </div>

                    <div className="form-group col-md-6">
                        <label>Claim Approval</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Approved"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-6">
                        <label>Updated By</label>
                        <input
                            type="text"
                            className="form-control"
                            value="Admin"
                            readOnly
                        />
                    </div>

                    <div className="form-group col-md-12">
                        <label>Admin Remarks</label>
                        <textarea
                            rows={5}
                            className="form-control"
                            placeholder="Enter remarks about this status update..."
                        ></textarea>
                    </div>

                    <div className="col-md-12 text-center">
                        <button
                            type="button"
                            className="btn_one"
                        >
                            Update Item Status
                        </button>
                    </div>

                </div>
            </form>

            <div
                className="col-lg-5 col-sm-12 col-xs-12 wow fadeInUp"
                data-wow-duration="1s"
                data-wow-delay="0.2s"
                data-wow-offset={0}
            >
                <div
                    className="map"
                    style={{
                        border: "2px dashed #dcdcdc",
                        borderRadius: "10px",
                        padding: "30px",
                        background: "#f8f9fa",
                        minHeight: "500px"
                    }}
                >
                    <div className="text-center">
                        <i
                            className="ti-package"
                            style={{
                                fontSize: "70px",
                                color: "#4b57d6",
                                marginBottom: "20px"
                            }}
                        ></i>

                        <h4>Item Status Summary</h4>

                        <p className="mt-3">
                            Review the updated item information before saving the changes.
                        </p>
                    </div>

                    <hr />

                    <p>
                        <strong>Item Name:</strong> Black Backpack
                    </p>

                    <p>
                        <strong>Category:</strong> Bags
                    </p>

                    <p>
                        <strong>Current Status:</strong>{" "}
                        <span style={{ color: "#ff9800", fontWeight: "bold" }}>
                            Found
                        </span>
                    </p>

                    <p>
                        <strong>New Status:</strong>{" "}
                        <span style={{ color: "#28a745", fontWeight: "bold" }}>
                            Claimed
                        </span>
                    </p>

                    <p>
                        <strong>Claim Status:</strong>{" "}
                        <span style={{ color: "#28a745", fontWeight: "bold" }}>
                            Approved
                        </span>
                    </p>

                    <p>
                        <strong>Updated By:</strong> Admin
                    </p>

                    <p>
                        <strong>Updated On:</strong> 24 July 2026
                    </p>

                    <div className="text-center mt-4">
                        <button
                            type="button"
                            className="btn_one"
                        >
                            View Item History
                        </button>
                    </div>
                </div>
            </div>
        </>
    </>)
}