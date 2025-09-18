<template>
  <section class="sectionProjects" id="projects">
    <header
      class="headerProjects"
      data-aos="fade-down"
      data-aos-duration="1000"
    >
      <h1 class="h1Projects">
        Projects <img class="folderIcon" src="/images/folderIconWhite.svg" />
      </h1>
    </header>
    <div class="cardsProjects">
      <article
        class="articleProjects"
        data-aos="fade-up"
        data-aos-duration="400"
      >
        <div class="imagePro">
          <img class="imgsP" src="/images/Diarlok.png" />
        </div>
        <div class="textosProjects">
          <h1 class="h1Projects">Diarlok</h1>
          <p class="pProjects">Discover the story behind each monument.</p>
        </div>
        <div class="iconProjectDiv">
          <img class="iconProject" src="/images/Html.png" />
          <img class="iconProject" src="/images/CSS.png" />
          <img class="iconProject" src="/images/JavaS.png" />
        </div>
        <button class="projectGithubBtn">
          <img class="githubIcon" src="/images/githubIcon.svg" /> Github
        </button>
      </article>
      <article
        class="articleProjects"
        data-aos="fade-up"
        data-aos-duration="400"
      >
        <div class="imagePro">
          <img class="imgsP" src="/images/FlowUpProject.png" />
        </div>
        <div class="textosProjects">
          <h1 class="h1Projects">FlowUp</h1>
          <p class="pProjects">
            A social network to connect in an agile and fun way.
          </p>
        </div>
        <div class="iconProjectDiv">
          <img class="iconProject" src="/images/Html.png" />
          <img class="iconProject" src="/images/CSS.png" />
          <img class="iconProject" src="/images/JavaS.png" />
          <img class="iconProject" src="/images/React.png" />
          <img class="iconProject" src="/vite.svg" />
          <img class="iconProject" src="/images/Mongo.png" />
        </div>
        <button class="projectGithubBtn">
          <img class="githubIcon" src="/images/githubIcon.svg" /> Github
        </button>
      </article>
      <article
        class="articleProjects"
        data-aos="fade-up"
        data-aos-duration="400"
      >
        <div class="imagePro">
          <img class="imgsP" src="/images/Porfolio.png" />
        </div>
        <div class="textosProjects">
          <h1 class="h1Projects">Portfolio</h1>
          <p class="pProjects">
            A personal portfolio website to showcase my work.
          </p>
        </div>
        <div class="iconProjectDiv">
          <img class="iconProject" src="/images/Html.png" />
          <img class="iconProject" src="/images/CSS.png" />
          <img class="iconProject" src="/images/JavaS.png" />
          <img class="iconProject" src="/images/Vue.png" />
          <img class="iconProject" src="/vite.svg" />
        </div>
        <button class="projectGithubBtn">
          <img class="githubIcon" src="/images/githubIcon.svg" /> Github
        </button>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sectionProjects {
  background-color: #000;
  height: 590px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 56px;
  border-bottom: 1px solid rgb(13, 155, 163);
  padding-block: 20px;
}

.headerProjects {
  padding-top: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.h1Projects {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgb(39, 249, 249);
  font-family: "Poppins", sans-serif;
}

.cardsProjects {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 75px;
}

.articleProjects {
  background: #000;
  width: 300px;
  height: 390px;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  color: #fff;
  gap: 20px;
  padding: 15px;
  padding-bottom: 0px;
  padding-top: 25px;
  transition: 0.1s;
  cursor: pointer;
}

.articleProjects:nth-child(1) {
  background: linear-gradient(
    145deg,
    rgba(0, 255, 170, 0.15),
    rgba(20, 20, 30, 0.9)
  );
  box-shadow: 0 0 19px rgba(0, 255, 170, 0.5);
}

.articleProjects:nth-child(2) {
  background: linear-gradient(
    145deg,
    rgba(0, 191, 255, 0.15),
    rgba(20, 20, 30, 0.9)
  );
  box-shadow: 0 0 19px rgba(0, 191, 255, 0.5);
}

.articleProjects:nth-child(3) {
  background: linear-gradient(
    145deg,
    rgba(128, 0, 255, 0.15),
    rgba(20, 20, 30, 0.9)
  );
  box-shadow: 0 0 19px rgba(128, 0, 255, 0.5);
}

.articleProjects:hover {
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.3);
  transition: 0.1s;
  scale: 1.07;
}

/* Fix para que AOS no bloquee el hover transform */
[data-aos] {
  transform: none !important;
}

.imgsP {
  width: 290px;
  height: 170px;
  border-radius: 7px;
}

.imagePro {
  display: flex;
  justify-content: center;
  align-items: center;
}

.textosProjects {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 10px;
}

.h1Projects {
  font-family: "Poppins", sans-serif;
}

.pProjects {
  font-family: "Poppins", sans-serif;
}

.projectGithubBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  background-color: #1c1c1c;
  border-style: none;
  height: 35px;
  border-radius: 6px;
  color: white;
  font-size: 16px;
  font-weight: regular;
  border: solid 1px rgb(33, 33, 33);
  font-weight: 600;
}

.projectGithubBtn:hover {
  border: solid 1px rgb(50, 50, 50);
  transition: 0.3s;
}

.folderIcon {
  width: 32px;
}

.iconProjectDiv {
  display: flex;
  gap: 14px;
  padding-left: 10px;
}

.iconProject {
  width: 25px;
  height: 25px;
}

.githubIcon {
  width: 26px;
}
</style>
