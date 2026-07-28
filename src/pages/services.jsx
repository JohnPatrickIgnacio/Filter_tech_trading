import "./../styles/services.css";
import {
  Droplets,
  Settings,
  Wrench,
  Factory,
  Building2,
  ClipboardList
} from "lucide-react";

export default function Services() {

  const services = [
    {
      icon: <Droplets size={45}/>,
      title: "Water Treatment",
      description:
        "Advanced water purification solutions designed to deliver clean and safe water."
    },
    {
      icon: <Settings size={45}/>,
      title: "Filtration Systems",
      description:
        "Customized RO and filtration systems built for residential and industrial needs."
    },
    {
      icon: <Wrench size={45}/>,
      title: "Maintenance Services",
      description:
        "Reliable inspection, repair, and system maintenance to keep operations running."
    },
    {
      icon: <Factory size={45}/>,
      title: "Industrial Solutions",
      description:
        "High-capacity water treatment systems designed for commercial applications."
    },
    {
      icon: <Building2 size={45}/>,
      title: "Commercial Systems",
      description:
        "Efficient filtration solutions for businesses, offices, and facilities."
    },
    {
      icon: <ClipboardList size={45}/>,
      title: "Consultation & Design",
      description:
        "Professional assessment and system planning based on your water requirements."
    }
  ];


  return (
    <section className="services">

      <div className="services-header">

        <h2>
          <span className="blue">Our</span>{" "}
          <span className="red">Services</span>
        </h2>

        <p>
          Providing innovative water solutions through quality
          systems, expert service, and reliable support.
        </p>

      </div>


      <div className="services-grid">

        {services.map((service,index)=>(
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>
              {service.title}
            </h3>

            <p>
              {service.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}