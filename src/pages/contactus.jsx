import "./../styles/contactus.css";
import {
  MapPin,
  Mail,
  Clock,
  Phone
} from "lucide-react";


export default function Contact(){

  return(

    <section className="contact">


      <div className="contact-header">

        <h2>
          <span className="red">Contact</span>{" "}
          <span className="blue">Us</span>
        </h2>

      </div>



      <div className="contact-container">


        {/* LEFT SIDE */}

        <div className="contact-left">

          <span className="small-title">
            Contact us
          </span>


          <h3>
            We look forward to hear from you
          </h3>


          <div className="map-container">

            <iframe
              title="Company Location"
              src="https://www.google.com/maps/embed"
              loading="lazy">
            </iframe>

          </div>


        </div>




        {/* RIGHT SIDE */}

        <div className="contact-info">


          <h3>
            Get in touch
          </h3>



          <div className="info-item">

            <MapPin/>

            <div>
              <strong>
                Office Address
              </strong>

              <p>
                249 Tindalo St. Sta Clara
                Sta Maria Bulacan
              </p>

            </div>

          </div>




          <div className="info-item">

            <Mail/>

            <div>

              <strong>
                Email Address
              </strong>

              <p>
                robdizon@gmail.com
              </p>

            </div>

          </div>




          <div className="info-item">

            <Clock/>

            <div>

              <strong>
                Office Hours
              </strong>

              <p>
                Monday - Sunday:
                8:00 AM - 5:00 PM
              </p>

            </div>

          </div>





          <div className="info-item">

            <Phone/>

            <div>

              <strong>
                Phone Number
              </strong>


              <p>
                Smart: 0920 945 5219
                <br/>
                0922 360 8996
                <br/>
                0942 334 9455
                <br/>
                Globe: 0926 029 0995
                <br/>
                0952 458 9679
              </p>


            </div>


          </div>


        </div>


      </div>


    </section>

  );

}