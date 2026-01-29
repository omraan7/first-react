import StarDark from "../stardark/StarDark";


export default function Contact() {
  return (
    <>
      <title>CONTACT</title>

      <div className="contact-section mt-4  ">
        <div className="container  ">
          <div className="d-flex justify-content-center align-items-center contact-content text-center flex-column vh-100">
            <h2 className="fs-1 fw-bold mb-4">CONTACT SECTION</h2>
            <StarDark />

            <form className="contact-form">
              <div className="form-group">
                <input type="text" className="form-control" required />
                <label>user Name</label>
              </div>

              <div className="form-group">
                <input type="text" className="form-control" required />
                <label>user Age</label>
              </div>

              <div className="form-group">
                <input type="text" className="form-control" required />
                <label>user Email</label>
              </div>

              <div className="form-group">
                <input type="password" className="form-control" required />
                <label>user Password</label>
              </div>

              <button type="button" className="send-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

    </>

  );
}
