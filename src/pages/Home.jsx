import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Tutors from "../components/Tutors";
import Partners from "../components/Partners";
import Contact from "../components/Contact";
import { homeSection } from "../data/HomeSection";
import { courcesSection } from "../data/CourcesSection";
import { contactSection } from "../data/ContactSection";
import { tutorsSection, tutorList } from "../data/TutorsSection";
import { partnersSection, partnersList } from "../data/PartnersSection";
import "../styles/Home.css";

import parse from "html-react-parser";

function Home() {
  return (
    <>
      <Navbar />

      <div className="wrapper">
        <section id="home">
          <img src={homeSection.image} />
          {/* parse untuk tampilan tertata agar terbaca tag htmlnya */}
          <div className="kolom">{parse(homeSection.content)}</div>
        </section>

        <section id="courses">
          <div className="kolom">
            <p className="deskripsi">You Will Need This</p>
            {parse(courcesSection.content)}
          </div>
          <img src={courcesSection.image} />
        </section>

        <section id="tutors">
          <div className="tengah">
            <div className="kolom">{parse(tutorsSection.content)}</div>

            <Tutors tutorList={tutorList} />
          </div>
        </section>

        <section id="partners">
          <div className="tengah">
            <div className="kolom">{parse(partnersSection.content)}</div>

            <Partners partnersList={partnersList} />
          </div>
        </section>

        <Contact contactSection={contactSection} />

        <Footer />
      </div>
    </>
  );
}

export default Home;
