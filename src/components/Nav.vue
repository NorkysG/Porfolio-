<template>
  <div class="div-nav">
    <nav class="nav">
      <div>
        <i class="fas fa-layer-group layer"></i>
        <span class="span1">Norkys</span><span class="span2">.dev</span>
      </div>
      <ul class="lista">
        <li data-aos="zoom-in" class="lis">
          <i class="fas fa-house house"> </i><a href="#home">Home</a>
        </li>
        <li data-aos="zoom-in" class="lis">
          <i class="fas fa-user user"> </i><a href="#aboutme">About me</a>
        </li>
        <li data-aos="zoom-in" class="lis">
          <i class="fas fa-tools tools"> </i><a href="#tools">Tools</a>
        </li>
        <li data-aos="zoom-in" class="lis">
          <i class="fas fa-code code"> </i><a href="#projects">Projects</a>
        </li>
        <li data-aos="zoom-in" class="lis">
          <i class="fas fa-envelope email"> </i><a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.layer {
  color: rgb(39, 249, 249);
}

.span1 {
  color: #fff;
  font-family: "Poppins", sans-serif;
  font-size: 22px;
}

.span2 {
  color: rgb(39, 249, 249);
  font-family: "Poppins", sans-serif;
  font-size: 22px;
}

.icono {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.name {
  color: #fff;
  font-weight: bold;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  font-size: 20px;
}

.dev {
  color: rgb(39, 249, 249);
  font-weight: bold;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  font-size: 20px;
}

.house {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.user {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.code {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.email {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.tools {
  color: rgb(39, 249, 249);
  margin: 10px;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  position: relative;
  z-index: 10;
}

.div-nav {
  background: linear-gradient(to bottom, #151e30, #0f1a28);
  height: 90px;
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 20;
}

.lista {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 25px;
  padding-left: 70px;
}

.lis a {
  color: #fff;
  text-decoration: none;
  font-weight: bold;
  font-size: 17px;
  font-family: "Poppins", sans-serif;
}

.icon {
  display: flex;
  justify-content: center;
  align-items: center;
}

.lista li a {
  display: inline-block;
  transition: 0.3s ease, color 0.3s ease;
}

.lista li a:hover {
  transform: translateY(-3px);
}
</style>
