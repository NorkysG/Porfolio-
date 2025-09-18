<template>
  <section class="sectionContact" id="contact">
    <header class="headerContact">
      <h1 class="h1Contact">Contact</h1>
    </header>
    <div class="divContact">
      <div class="divsInfo">
        <div class="infoContact">
          <img class="iconContact" src="/images/Phone.png" />
          <p class="pContact">+1 809-974-9584</p>
        </div>
        <div class="infoContact">
          <img class="iconContact" src="/images/Correo.png" />
          <p class="pContact">norkysgabrielasanchezreyes@gmail.com</p>
        </div>
        <div class="infoContact">
          <img class="iconContact" src="/images/locationIcon.svg" />
          <p class="pContact">Santo Domingo Este, Dominican Republic</p>
        </div>
      </div>
      <div class="socialContact">
        <a
          href="https://www.linkedin.com/in/norkys-gabriela-sanchez-reyes-643947362"
        >
          <img class="icons" src="/images/Link.png" />
        </a>

        <a
          href="https://github.com/NorkysS30?tab=overview&from=2024-12-01&to=2024-12-31"
        >
          <img class="icons" src="/images/GitHubIcon.png" />
        </a>

        <a>
          <img class="icons" src="/images/Insta.png" />
        </a>
        <a>
          <img class="icons" src="/images/Gmail.png" />
        </a>
      </div>
    </div>
    <p class="derechos">© Norkys Gabriela Sanchez. Sin derechos reservados</p>
  </section>
</template>

<style scoped>
.sectionContact {
  background-color: #000;
  padding-block: 30px;
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.headerContact {
  padding-left: 80px;
}

.divContact {
  display: flex;
  gap: 120px;
  padding-left: 80px;
}

.infoContact {
  display: flex;
  align-items: center;
  gap: 6px;
}

.divsInfo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pContact {
  color: #fff;
  font-family: "Poppins", sans-serif;
}

.h1Contact {
  color: rgb(39, 249, 249);
  font-family: "Poppins", sans-serif;
}

.iconContact {
  width: 30px;
}

.icons {
  width: 35px;
  cursor: pointer;
}

.socialContact {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.derechos {
  color: #fff;
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  width: 100%;
  text-align: center;
}
</style>
