<script setup>
import Nav from "../components/Nav.vue";
import AboutMe from "../components/AboutMe.vue";
import Tools from "../components/Tools.vue";
import Projects from "../components/Projects.vue";
import Contact from "../components/Contact.vue";
</script>

<template>
  <main>
    <div class="container1" id="home">
      <div class="info">
        <h1 data-aos="slide-right" data-aos-duration="1000" class="h1">
          Hello, I'm Norkys.
        </h1>

        <h2 data-aos="slide-right" data-aos-duration="1000" class="h2">
          <span class="blanco">Web</span> <span class="azul">Developer</span>
        </h2>

        <p data-aos="slide-right" data-aos-duration="1000" class="frase">
          For me, web development is more than just writing code. <br />
          It is a way of bringing ideas to life.
        </p>

        <div class="botones">
          <a class="downloadCV" href="/CV_Norkys_Sanchez.pdf" Download>
            <button data-aos="fade-up" data-aos-duration="1000" class="bton-1">
              Download CV <img class="fileIcon" src="/images/fileIcon.svg" />
            </button>
          </a>
          <button data-aos="fade-up" data-aos-duration="1000" class="bton-2">
            Contact me <img class="fileIcon" src="/images/phoneIcon.svg" />
          </button>
        </div>
      </div>

      <div class="photo-social">
        <img
          data-aos="slide-left"
          data-aos-duration="1000"
          class="img"
          src="/images/foto.jpg"
        />

        <div class="social">
          <a
            href="https://www.linkedin.com/in/norkys-gabriela-sanchez-reyes-643947362"
            target="_blank"
          >
            <img class="iconsHome" src="/images/Linkedin.png" />
          </a>
          <a
            href="https://github.com/NorkysS30?tab=overview&from=2024-12-01&to=2024-12-31"
            target="_blank"
          >
            <img class="iconsHome" src="/images/Github.png" />
          </a>
          <img class="iconsHome" src="/images/Instagram.png" />
          <img class="iconsHome" src="/images/Mail.png" />
        </div>
      </div>
    </div>

    <Nav />
    <AboutMe />
    <Tools />
    <Projects />
    <Contact />

    <section></section>
  </main>
</template>

<style scoped>
.container1 {
  display: flex;
  flex-direction: row;
  background-color: #000;
  background-size: cover;
  height: 690px;
  width: 100%;
  justify-content: center;
  align-items: center;
  background-position: center;
  border-bottom: 1px solid rgb(13, 155, 163);
  gap: 60px;
}

.info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: center;
  margin-top: 30px;
}

.h1 {
  color: rgb(13, 155, 163);
  font-family: "Poppins", sans-serif;
  font-size: 22px;
}

.h2 {
  font-size: 40px;
  font-family: "Roboto", sans-serif;
  font-weight: bold;
}

.blanco {
  color: #fff;
}

.azul {
  color: rgb(39, 249, 249);
}

.frase {
  color: #fff;
  font-family: "Roboto", sans-serif;
  font-weight: bold;
  line-height: 20px;
}

.photo-social {
  display: flex;
  gap: 25px;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}

.img {
  height: 200px;
  width: 200px;
  border-radius: 50%;
  border: 3px solid #71bfff;
  box-shadow: 0 0 15px #71bfff;
}

.social {
  display: flex;
  gap: 10px;
}

.linken {
  width: 55px;
  height: 55px;
}

.iconsHome {
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.botones {
  margin: 20px;
  display: flex;
}

.downloadCV {
  text-decoration: none;
}

.bton-1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  text-decoration: none;
  padding-inline: 10px;
  margin: 10px;
  width: auto;
  height: 45px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  color: rgb(0, 0, 0);
  background-color: rgb(39, 249, 249);
  transition: transform 0.2s ease;
}

.bton-1:hover {
  transform: translateY(-10px);
}

.bton-2 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin: 10px;
  width: 145px;
  height: 45px;
  border-radius: 10px;
  border: 2px solid rgb(39, 249, 249);
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  background-color: transparent;
  color: #fff;
}

.fileIcon {
  width: 25px;
}

.gif-cubo {
  height: 300px;
  width: 300px;
  margin-left: -50px;
}


</style>
