<template>
  <section class="sectionToolsContainer" id="tools">
    <header class="headerTools" data-aos="fade-dowm" data-aos-duration="1000">
      <h1 class="h1Tools">
        Tools & technologies
        <img class="toolboxIcon" src="/images/toolboxIconWhite.svg" />
      </h1>
    </header>
    <div class="toolsContainer">
      <div class="toolsLeft">
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/Html.png" />
          <p class="pTools">The basis of every well-structured website.</p>
        </article>
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/JavaS.png" />
          <p class="pTools">I give life and logic to the interface</p>
        </article>
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/Vue.png" />
          <p class="pTools">Quick, flexible, and focused on results.</p>
        </article>
      </div>
      <div class="toolsRight">
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/CSS.png" />
          <p class="pTools">Where design and details come to life.</p>
        </article>
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/React.png" />
          <p class="pTools">Smart components, modern interfaces.</p>
        </article>
        <article
          class="articleTools"
          data-aos="fade-up"
          data-aos-duration="300"
        >
          <img class="logos" src="/images/Git.png" />
          <p class="pTools">Complete code control, no chaos.</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sectionToolsContainer {
  width: 100%;
  height: 650px;
  background-color: #000;
  display: flex;
  flex-direction: column;
  gap: 46px;
  justify-content: center;
  border-bottom: 1px solid rgb(13, 155, 163);
}

.articleTools {
  width: 360px;
  height: 130px;
  border: 1px solid #00f0ff;
  box-shadow: 0 0 10px #00f0ff, inset 0 0 10px #00f0ff;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
  transition: all 0.3s ease;
}

.articleTools:hover {
  box-shadow: 0 0 20px #00f0ff, inset 0 0 20px #00f0ff;
  transform: translateY(-5px);
  transition: 0.3s;
}

.toolsContainer {
  justify-content: center;
  align-items: center;
  display: flex;
  gap: 100px;
}

.toolsLeft {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.toolsRight {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.headerTools {
  display: flex;
  justify-content: center;
  align-items: center;
}

.h1Tools {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgb(39, 249, 249);
  font-family: "Poppins", sans-serif;
}

.pTools {
  color: #fff;
  font-family: "Poppins", sans-serif;
}

.toolboxIcon {
  width: 32px;
}

.logos {
  width: 40px;
  height: 40px;
}
</style>
