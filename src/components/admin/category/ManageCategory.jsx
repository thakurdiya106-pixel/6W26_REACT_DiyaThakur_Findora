import { Link } from "react-router-dom";
export default function ManageCategories(){
    return(<>
    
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
          <h1>Manage Category</h1>

          <p className="mt-3">
            Organize and manage all item categories available in the Findora
            system. Administrators can create, update, and maintain categories
            to help students report and find lost items more efficiently.
          </p>

          <ul>
            <li>
              <Link to="manage/category">ManageCategory</Link>
            </li>
            <li> / Manage Category</li>
          </ul>
        </div>
        {/* //.HERO-TEXT */}
      </div>
      {/* END COL */}
    </div>
    {/* END CONTAINER */}
  </section>
  {/* END SECTION TOP */}

  {/* Category 1 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/1.png"
        className="img-fluid"
        alt="Bags"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Bags & Backpacks</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT001
    </p>

    <p>
      <span className="ti-layers"></span> Used for reporting bags and backpacks.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 2 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/2.png"
        className="img-fluid"
        alt="Electronics"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Electronics</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT002
    </p>

    <p>
      <span className="ti-layers"></span> Mobile phones, laptops, earphones and gadgets.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 3 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/3.png"
        className="img-fluid"
        alt="Books"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Books & Notes</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT003
    </p>

    <p>
      <span className="ti-layers"></span> Academic books, notebooks and study materials.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 4 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/4.png"
        className="img-fluid"
        alt="ID Cards"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">ID Cards</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT004
    </p>

    <p>
      <span className="ti-layers"></span> College IDs, library cards and access cards.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 5 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/5.png"
        className="img-fluid"
        alt="Keys"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Keys</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT005
    </p>

    <p>
      <span className="ti-layers"></span> Room keys, vehicle keys and locker keys.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 6 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/6.png"
        className="img-fluid"
        alt="Water Bottles"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Water Bottles</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT006
    </p>

    <p>
      <span className="ti-layers"></span> Personal bottles, flasks and tumblers.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 7 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/7.png"
        className="img-fluid"
        alt="Clothing"
      />
      <span>Category</span>
    </div>
 
 
     <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Clothing</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT007
    </p>

    <p>
      <span className="ti-layers"></span> Jackets, hoodies, sweaters, uniforms and other clothing items.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div>

{/* Category 8 */}
<div className="col-lg-4 col-sm-6 col-xs-12">
  <div className="single_course">
    <div className="single_c_img">
      <img
        src="assets/img/course/8.png"
        className="img-fluid"
        alt="Others"
      />
      <span>Category</span>
    </div>

    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />
    <i className="fa fa-folder" />

    <h4>
      <a href="#">Others</a>
    </h4>

    <p>
      <span className="ti-package"></span> Category ID : CAT008
    </p>

    <p>
      <span className="ti-layers"></span> Miscellaneous items that do not belong to any specific category.
    </p>

    <div className="price">Status : Active</div>
  </div>
</div> 
    </>
    </>)
}