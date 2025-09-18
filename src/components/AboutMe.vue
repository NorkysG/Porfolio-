<template>
 
  <section class="generalSection" id="aboutme">
    <div class="centralDiv">
      <header class="headerAboutMe" data-aos="fade-dowm" data-aos-duration="1000">
        <h1 class="h1Title">About Me <img class="aboutMeIcon" src="/images/aboutMeIcon.svg" /></h1>
      </header>
      <div class="divAboutMe">
      <article class="sections" data-aos="fade-up" data-aos-duration="1000">
        <div class="divIconTitle">
          <img class="iconAboutMe" src="/images/Creative.png"/>
        <h2 class="titles">Creative with code</h2>
        </div>
        <div class="linea"></div>
        <p class="frases">
          I like to create solutions that not only work, but also connect with
          people.
        </p>
      </article>

      <article class="sections" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
        <div class="divIconTitle">
          <img class="iconAboutMe" src="/images/Passionate.png"/>
        <h2 class="titles">Passionate about technology</h2>
        </div>
        <div class="linea"></div>
        <p class="frases">I enjoy exploring how technology can transform ideas into real solutions.</p>
      </article>

      <article class="sections" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
        <div class="divIconTitle">
          <img class="iconAboutMeR" src="/images/Resolute.png"/>
        <h2 class="titles">Resolute in each project</h2>
        </div>
        <div class="linea"></div>
        <p class="frases"> I always look for the best way to solve each challenge efficiently.</p>
      </article>
       
      <article class="sections" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
        <div class="divIconTitle">
          <img class="iconAboutMe" src="/images/Learning.png"/>
          <h2 class="titles">Learning every day</h2>
        </div>
        <div class="linea"></div>
        <p class="frases"> I continuously improve my skills to stay updated with the latest technologies and trends.</p>
      </article>
      </div>
    </div>
    <img src="/images/Iconos.png" data-aos="zoom-in" data-aos-duration="500"></img>
  </section>
</template>

<style scoped>
.generalSection {
  background-color: #000;
  border-bottom: 1px solid #fff;
  height: 750px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 150px;
  border-bottom: 1px solid rgb(13, 155, 163);
  
}

.sections {
  flex-direction: column;
  display: flex;
  gap: 13px;
}

.linea {
  height: 1px;
  background-color: #fff;
}

.titles {
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-size: 20px;
}

.frases {
  color: #fff;
  width: 500px;
  font-size: 20px;
}

.headerAboutMe {
  color: rgb(39, 249, 249);
  font-size: 18px;
  font-family: 'Poppins', sans-serif;
  margin: 10px;
}

.h1Title {
  display: flex;
  align-items: center;
  gap: 10px
}

.divAboutMe {
  display: flex;
  flex-direction: column;
  gap: 35px;
}

.divIconTitle {
  display: flex;
  gap: 5px;
}

.iconAboutMe {
  width: 28px;
}

.iconAboutMeR {
  width: 36px;
}

.aboutMeIcon {
  width: 34px;
}

.centralDiv {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
</style>
